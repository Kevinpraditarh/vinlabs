import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

interface ContactPayload {
  fullName?: string;
  company?: string;
  email?: string;
  whatsapp?: string;
  projectCategory?: string;
  industry?: string;
  projectDescription?: string;
  estimatedBudget?: string;
  desiredTimeline?: string;
  privacyConsent?: boolean;
  websiteTrap?: string;
  elapsedMs?: number;
  locale?: string;
}

// Lightweight per-process rate limiter (sliding 10-minute window)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return false;
  }
  entry.count += 1;
  return true;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        {
          ok: false,
          code: "RATE_LIMITED",
          error: "Too many inquiry attempts. Please wait a few minutes before retrying.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json().catch(() => null)) as ContactPayload | null;
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, code: "INVALID_JSON", error: "Invalid request payload." },
        { status: 400 }
      );
    }

    // Spam protection: honeypot & suspiciously rapid bot submission
    if (typeof body.websiteTrap === "string" && body.websiteTrap.trim().length > 0) {
      return NextResponse.json(
        { ok: false, code: "SPAM_DETECTED", error: "Submission rejected by spam protection." },
        { status: 400 }
      );
    }
    if (typeof body.elapsedMs === "number" && body.elapsedMs < 1200) {
      return NextResponse.json(
        { ok: false, code: "TOO_FAST", error: "Please review your inquiry before submitting." },
        { status: 400 }
      );
    }

    // Strict server-side validation
    const fullName = sanitizeText(body.fullName, 120);
    const company = sanitizeText(body.company, 160);
    const email = sanitizeText(body.email, 160);
    const whatsapp = sanitizeText(body.whatsapp, 40);
    const projectCategory = sanitizeText(body.projectCategory, 120);
    const industry = sanitizeText(body.industry, 120);
    const projectDescription = sanitizeText(body.projectDescription, 4000);
    const estimatedBudget = sanitizeText(body.estimatedBudget, 120);
    const desiredTimeline = sanitizeText(body.desiredTimeline, 120);
    const privacyConsent = body.privacyConsent === true;

    const validationErrors: string[] = [];
    if (fullName.length < 2) validationErrors.push("Full name is required.");
    if (company.length < 2) validationErrors.push("Company name is required.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) validationErrors.push("Valid email is required.");
    if (whatsapp.length < 8) validationErrors.push("Valid WhatsApp number is required.");
    if (!projectCategory) validationErrors.push("Project category is required.");
    if (!industry) validationErrors.push("Industry is required.");
    if (projectDescription.length < 20) {
      validationErrors.push("Project description must be at least 20 characters.");
    }
    if (!desiredTimeline) validationErrors.push("Desired timeline is required.");
    if (!privacyConsent) validationErrors.push("Privacy policy consent is required.");

    if (validationErrors.length > 0) {
      return NextResponse.json(
        {
          ok: false,
          code: "VALIDATION_ERROR",
          error: validationErrors.join(" "),
        },
        { status: 400 }
      );
    }

    // 1. Always persist valid inquiries in the relational database first
    const savedInquiry = await prisma.contactInquiry.create({
      data: {
        fullName,
        company,
        email,
        whatsapp,
        projectCategory,
        industry,
        projectDescription,
        estimatedBudget: estimatedBudget || null,
        desiredTimeline,
        locale: body.locale === "en" ? "en" : "id",
        status: "NEW",
        isRead: false,
        deliveryStatus: "STORED_ONLY",
        ipAddress: ip,
      },
    });

    // 2. Optional real-time email/webhook notifications (strictly server-side env vars)
    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const contactToEmail = process.env.CONTACT_TO_EMAIL?.trim();
    const contactFromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() || "Vinlabs Website <no-reply@VINSLAB.MY.ID>";
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
    const webhookSecret = process.env.CONTACT_WEBHOOK_SECRET?.trim();

    const hasResend = Boolean(resendApiKey && contactToEmail);
    const hasWebhook = Boolean(webhookUrl);

    const structuredRecord = {
      id: savedInquiry.id,
      source: "vinslab.my.id",
      submittedAt: savedInquiry.createdAt.toISOString(),
      fullName,
      company,
      email,
      whatsapp,
      projectCategory,
      industry,
      estimatedBudget: estimatedBudget || "Not specified",
      desiredTimeline,
      projectDescription,
    };

    const deliveryResults: string[] = ["database"];

    if (hasResend && resendApiKey && contactToEmail) {
      const emailText = [
        `New Project Inquiry — vinslab.my.id`,
        `====================================`,
        `Inquiry ID: ${savedInquiry.id}`,
        `Full Name: ${fullName}`,
        `Company: ${company}`,
        `Email: ${email}`,
        `WhatsApp: ${whatsapp}`,
        `Category: ${projectCategory}`,
        `Industry: ${industry}`,
        `Estimated Budget: ${estimatedBudget || "Not specified"}`,
        `Desired Timeline: ${desiredTimeline}`,
        ``,
        `Project Description:`,
        projectDescription,
      ].join("\n");

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: contactFromEmail,
          to: [contactToEmail],
          reply_to: email,
          subject: `[Vinlabs Inquiry] ${company} — ${projectCategory}`,
          text: emailText,
        }),
      }).catch(() => null);

      if (resendRes?.ok) {
        deliveryResults.push("email");
        await prisma.contactInquiry.update({
          where: { id: savedInquiry.id },
          data: { deliveryStatus: "EMAIL_SENT" },
        });
      }
    }

    if (hasWebhook && webhookUrl) {
      const webhookHeaders: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (webhookSecret) {
        webhookHeaders["X-Vinlabs-Webhook-Secret"] = webhookSecret;
      }

      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: webhookHeaders,
        body: JSON.stringify(structuredRecord),
      }).catch(() => null);

      if (webhookRes?.ok) {
        deliveryResults.push("webhook");
        if (!deliveryResults.includes("email")) {
          await prisma.contactInquiry.update({
            where: { id: savedInquiry.id },
            data: { deliveryStatus: "WEBHOOK_SENT" },
          });
        }
      }
    }

    return NextResponse.json(
      {
        ok: true,
        inquiryId: savedInquiry.id,
        deliveredVia: deliveryResults,
        message:
          body.locale === "id"
            ? "Terima kasih. Permintaan proyek Anda telah tercatat di sistem Vinlabs Teknologi Indonesia dan akan segera ditinjau tim kami."
            : "Thank you. Your project inquiry has been recorded in Vinlabs Teknologi Indonesia's system and will be reviewed shortly.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API unexpected error:", error);
    return NextResponse.json(
      {
        ok: false,
        code: "INTERNAL_ERROR",
        error: "An unexpected error occurred while processing your inquiry.",
      },
      { status: 500 }
    );
  }
}
