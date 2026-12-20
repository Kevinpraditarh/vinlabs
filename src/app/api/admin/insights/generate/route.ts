import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, logAudit, requireAdminApi } from "@/lib/auth";
import { sanitizeHtml } from "@/lib/sanitize";
import { uploadMediaFile } from "@/lib/supabase-storage";

const generateSchema = z.object({
  topic: z.string().trim().min(5, "Please describe the article topic (at least 5 characters).").max(500),
  generateImage: z.boolean().optional().default(true),
});

interface GeneratedArticleJson {
  titleId: string;
  titleEn: string;
  categoryId: string;
  categoryEn: string;
  subtitleId: string;
  subtitleEn: string;
  contentHtml: string;
  contentEnHtml: string;
  tags: string[];
  readingTimeMinutes: number;
  seoTitle: string;
  seoDescription: string;
  imagePrompt: string;
}

export async function POST(request: NextRequest) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        code: "GEMINI_NOT_CONFIGURED",
        error:
          "GEMINI_API_KEY is not configured. Add GEMINI_API_KEY from Google AI Studio (aistudio.google.com/apikey) to your server environment variables.",
      },
      { status: 503 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = generateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.errors[0]?.message || "Invalid topic input." },
      { status: 400 }
    );
  }

  const { topic, generateImage } = parsed.data;

  // 1. Generate structured bilingual engineering article via Gemini 2.5 Flash
  const systemInstruction = `You are a Principal Software Engineer and Technical Editor at Vinslab Teknologi Indonesia (vinslab.my.id).
Write an authoritative, educational, practical engineering journal article in BOTH Bahasa Indonesia and English based on the requested topic.
Avoid generic marketing fluff and hype. Focus on real architectural trade-offs, security, scalability, and engineering lessons.

Return STRICT JSON matching this exact schema:
{
  "titleId": "Editorial title in Bahasa Indonesia",
  "titleEn": "Editorial title in English",
  "categoryId": "Short category in ID (e.g. Arsitektur Teknis, Performa & Keamanan, AI & Otomatisasi, Mobile Engineering)",
  "categoryEn": "Short category in EN (e.g. Technical Architecture, Performance & Security, AI & Automation, Mobile Engineering)",
  "subtitleId": "2-sentence compelling summary in Bahasa Indonesia",
  "subtitleEn": "2-sentence compelling summary in English",
  "contentHtml": "Well-structured semantic HTML article in Bahasa Indonesia using <h2>, <p>, <ul><li>, <blockquote> tags (at least 3 sections, ~450-650 words)",
  "contentEnHtml": "Well-structured semantic HTML article in English using <h2>, <p>, <ul><li>, <blockquote> tags (at least 3 sections, ~450-650 words)",
  "tags": ["Tag1", "Tag2", "Tag3", "Tag4"],
  "readingTimeMinutes": 6,
  "seoTitle": "Concise SEO title under 65 chars",
  "seoDescription": "Concise meta description under 155 chars",
  "imagePrompt": "A concise 16:9 dark-editorial technical architecture diagram prompt on deep charcoal (#101216) and graphite (#1C2229) grid with off-white linework and electric lime (#D7FF64) highlights illustrating this topic visually without cluttered text"
}`;

  const textModel = process.env.GEMINI_TEXT_MODEL?.trim() || "gemini-flash-latest";
  const textEndpoint = `https://generativelanguage.googleapis.com/v1beta/models/${textModel}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const textRes = await fetch(textEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: `${systemInstruction}\n\nTOPIC:\n${topic}` }],
        },
      ],
      generationConfig: {
        temperature: 0.7,
        responseMimeType: "application/json",
      },
    }),
  }).catch(() => null);

  if (!textRes || !textRes.ok) {
    const errText = textRes ? await textRes.text().catch(() => "") : "Network error";
    console.error("[gemini-generate] Text generation failed:", textRes?.status, errText);
    return NextResponse.json(
      {
        ok: false,
        error: `Gemini API request failed (${textRes?.status || "network"}). Verify your GEMINI_API_KEY and quota.`,
      },
      { status: 502 }
    );
  }

  const textJson = await textRes.json().catch(() => null);
  const rawText = textJson?.candidates?.[0]?.content?.parts?.[0]?.text || "";

  let article: GeneratedArticleJson | null = null;
  try {
    article = JSON.parse(rawText) as GeneratedArticleJson;
  } catch {
    const cleaned = rawText.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
    try {
      article = JSON.parse(cleaned) as GeneratedArticleJson;
    } catch {
      article = null;
    }
  }

  if (!article || !article.titleEn || !article.contentHtml) {
    return NextResponse.json(
      { ok: false, error: "Gemini returned an unexpected format. Please try again." },
      { status: 502 }
    );
  }

  // 2. Optionally generate educational cover image via Gemini Image model & upload to Supabase Storage
  let coverImageUrl: string | null = null;
  let imageWarning: string | null = null;

  if (generateImage && article.imagePrompt) {
    try {
      const imageModels = [
        process.env.GEMINI_IMAGE_MODEL?.trim() || "gemini-3.1-flash-image",
        "gemini-3.1-flash-lite-image",
      ];

      let imgRes: Response | null = null;
      for (const imageModel of imageModels) {
        const imgEndpoint = `https://generativelanguage.googleapis.com/v1beta/models/${imageModel}:generateContent?key=${encodeURIComponent(apiKey)}`;
        const attempt = await fetch(imgEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [
                  {
                    text: `Create a crisp 16:9 widescreen educational technical illustration for an engineering article. ${article.imagePrompt}. Deep charcoal #101216 background, subtle graphite #1C2229 grid, crisp off-white linework, selective electric lime #D7FF64 highlights. Clean editorial tech studio aesthetic, no watermarks, no paragraphs of text.`,
                  },
                ],
              },
            ],
            generationConfig: {
              responseModalities: ["IMAGE"],
            },
          }),
        });
        imgRes = attempt;
        if (attempt.ok) break;
      }

      if (imgRes && imgRes.ok) {
        const imgJson = await imgRes.json().catch(() => null);
        const parts = imgJson?.candidates?.[0]?.content?.parts || [];
        const inlineImage = parts.find(
          (p: { inlineData?: { data?: string; mimeType?: string } }) => p?.inlineData?.data
        )?.inlineData;

        if (inlineImage?.data) {
          const mimeType = inlineImage.mimeType || "image/png";
          const ext = mimeType.includes("jpeg") || mimeType.includes("jpg") ? ".jpg" : ".png";
          const bytes = Buffer.from(inlineImage.data, "base64");
          const fileName = `ai-insight-${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;

          const uploaded = await uploadMediaFile({ fileName, bytes, mimeType });
          coverImageUrl = uploaded.url;

          await prisma.mediaAsset.create({
            data: {
              fileName,
              originalName: `AI Cover - ${article.titleEn.slice(0, 80)}${ext}`,
              url: uploaded.url,
              mimeType,
              sizeBytes: bytes.length,
              altText: article.titleEn.slice(0, 180),
              uploadedById: auth.user.id,
            },
          });
        } else {
          imageWarning = "Article generated, but Gemini did not return an image payload.";
        }
      } else {
        imageWarning = `Article generated, but image generation returned HTTP ${imgRes?.status || "error"}. You can still upload or select an image manually.`;
      }
    } catch (err) {
      console.error("[gemini-generate] Image generation error:", err);
      imageWarning = "Article generated, but cover image generation encountered an error.";
    }
  }

  await logAudit({
    userId: auth.user.id,
    actorEmail: auth.user.email,
    action: "INSIGHT_AI_GENERATED",
    entityType: "Insight",
    details: { topic: topic.slice(0, 120), hasImage: Boolean(coverImageUrl) },
    ipAddress: getClientIp(request),
  });

  return NextResponse.json({
    ok: true,
    article: {
      titleId: article.titleId,
      titleEn: article.titleEn,
      categoryId: article.categoryId || "Arsitektur Teknis",
      categoryEn: article.categoryEn || "Technical Architecture",
      subtitleId: article.subtitleId,
      subtitleEn: article.subtitleEn,
      contentHtml: sanitizeHtml(article.contentHtml),
      contentEnHtml: article.contentEnHtml ? sanitizeHtml(article.contentEnHtml) : null,
      tags: Array.isArray(article.tags) ? article.tags.slice(0, 6) : [],
      readingTimeMinutes: Number(article.readingTimeMinutes) || 5,
      seoTitle: article.seoTitle || article.titleEn,
      seoDescription: article.seoDescription || article.subtitleEn,
      coverImageUrl: coverImageUrl || "/images/insights/default-insight.jpg",
    },
    imageWarning,
  });
}
