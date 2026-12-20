export interface ProposalCostItem {
  id: string;
  name: string;
  description: string;
  qty: number;
  unitPrice: number; // IDR
}

export interface ProposalPhase {
  id: string;
  name: string;
  duration: string;
  deliverables: string;
}

export interface ProposalData {
  proposalNumber: string;
  date: string;
  validDays: number;
  clientCompany: string;
  clientPic: string;
  clientPosition: string;
  clientAddress: string;
  projectTitle: string;
  executiveSummary: string;
  scopeItems: string[];
  phases: ProposalPhase[];
  costItems: ProposalCostItem[];
  discountAmount: number;
  includePpn: boolean;
  paymentTerms: string[];
  warrantyNote: string;
  signerName: string;
  signerTitle: string;
}

function formatIdr(amount: number): string {
  return `Rp ${Math.round(amount).toLocaleString("id-ID")}`;
}

/**
 * Draws the official Vinslab "VL Cantilever" vector emblem directly into a jsPDF instance.
 * Coordinates map from the 96x96 master brand grid to (x, y, size).
 */
export function drawVinslabMarkPdf(
  doc: import("jspdf").jsPDF,
  x: number,
  y: number,
  size: number,
  options?: { darkSurface?: boolean }
) {
  const s = size / 96;
  const darkSurface = options?.darkSurface ?? true;

  // Primary V+L Foundation Beam: (8,12)->(27,12)->(54.5,67)->(84,67)->(84,84)->(44,84)
  if (darkSurface) {
    doc.setFillColor(242, 243, 238);
  } else {
    doc.setFillColor(16, 18, 22);
  }
  doc.lines(
    [
      [19, 0],
      [27.5, 55],
      [29.5, 0],
      [0, 17],
      [-40, 0],
    ],
    x + 8 * s,
    y + 12 * s,
    [s, s],
    "F",
    true
  );

  // Ascending V Vector Chisel: (69,12)->(88,12)->(63,62)->(53.5,43)
  if (darkSurface) {
    doc.setFillColor(215, 255, 100);
  } else {
    doc.setFillColor(98, 139, 0);
  }
  doc.lines(
    [
      [19, 0],
      [-25, 50],
      [-9.5, -19],
    ],
    x + 69 * s,
    y + 12 * s,
    [s, s],
    "F",
    true
  );
}

export async function generateVinslabProposalPdf(data: ProposalData) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth(); // 595.28
  const pageHeight = doc.internal.pageSize.getHeight(); // 841.89
  const margin = 46;
  const contentWidth = pageWidth - margin * 2;

  const drawContentHeader = (sectionTag: string) => {
    doc.setFillColor(250, 250, 248);
    doc.rect(0, 0, pageWidth, pageHeight, "F");

    doc.setFillColor(16, 18, 22);
    doc.rect(0, 0, pageWidth, 64, "F");
    doc.setFillColor(215, 255, 100);
    doc.rect(0, 0, pageWidth, 3, "F");

    drawVinslabMarkPdf(doc, margin, 18, 28, { darkSurface: true });

    doc.setTextColor(242, 243, 238);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("VINSLAB", margin + 35, 31);
    doc.setTextColor(140, 155, 170);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.2);
    doc.text("TEKNOLOGI INDONESIA", margin + 35, 42);

    doc.setTextColor(242, 243, 238);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.text(sectionTag, pageWidth - margin, 30, { align: "right" });
    doc.setTextColor(140, 155, 170);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.text(data.proposalNumber, pageWidth - margin, 42, { align: "right" });
  };

  const drawContentFooter = (pageNum: number, totalPages: number) => {
    const fy = pageHeight - 36;
    doc.setDrawColor(215, 220, 224);
    doc.line(margin, fy - 10, pageWidth - margin, fy - 10);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(110, 122, 134);
    doc.text(
      "Vinslab Teknologi Indonesia  ·  Surabaya, East Java  ·  WhatsApp +62 895-6380-40894  ·  pradita312@gmail.com",
      margin,
      fy + 4
    );
    doc.text(`Page ${pageNum} of ${totalPages}`, pageWidth - margin, fy + 4, { align: "right" });
  };

  // =========================================================================
  // PAGE 1 — PREMIUM DARK EDITORIAL COVER PAGE
  // =========================================================================
  doc.setFillColor(16, 18, 22);
  doc.rect(0, 0, pageWidth, pageHeight, "F");

  // Subtle architectural grid lines
  doc.setDrawColor(28, 34, 41);
  doc.setLineWidth(0.5);
  for (let gx = 46; gx < pageWidth; gx += 46) {
    doc.line(gx, 0, gx, pageHeight);
  }
  for (let gy = 46; gy < pageHeight; gy += 46) {
    doc.line(0, gy, pageWidth, gy);
  }

  // Top Electric Lime Accent Bar
  doc.setFillColor(215, 255, 100);
  doc.rect(0, 0, pageWidth, 8, "F");

  // Brand Emblem — VL Cantilever Vector Mark
  drawVinslabMarkPdf(doc, margin, 58, 42, { darkSurface: true });

  doc.setTextColor(242, 243, 238);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("VINSLAB", margin + 54, 75);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(140, 155, 170);
  doc.text("TEKNOLOGI INDONESIA  ·  DIGITAL TECHNOLOGY & ENGINEERING", margin + 54, 91);

  // Document Ref Tag
  doc.setTextColor(215, 255, 100);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("OFFICIAL PROJECT PROPOSAL", margin, 210);
  doc.setFillColor(215, 255, 100);
  doc.rect(margin, 218, 54, 3, "F");

  // Main Proposal Title
  doc.setTextColor(242, 243, 238);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(30);
  const titleLines = doc.splitTextToSize(data.projectTitle || "Digital Solution Proposal", contentWidth);
  doc.text(titleLines, margin, 265);

  const afterTitleY = 265 + titleLines.length * 36 + 16;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(165, 178, 190);
  const tagline = "Engineering Possibilities. Building What’s Next.";
  doc.text(tagline, margin, afterTitleY);

  // Prepared For Card
  const cardY = 500;
  doc.setFillColor(24, 29, 36);
  doc.setDrawColor(50, 60, 72);
  doc.rect(margin, cardY, contentWidth, 160, "FD");
  doc.setFillColor(215, 255, 100);
  doc.rect(margin, cardY, 4, 160, "F");

  doc.setTextColor(215, 255, 100);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text("PREPARED EXCLUSIVELY FOR", margin + 22, cardY + 28);

  doc.setTextColor(242, 243, 238);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text(data.clientCompany || "Client Organization", margin + 22, cardY + 56);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(200, 210, 220);
  const picLine = [data.clientPic, data.clientPosition].filter(Boolean).join(" — ");
  if (picLine) doc.text(picLine, margin + 22, cardY + 78);
  if (data.clientAddress) {
    doc.setFontSize(9.5);
    doc.setTextColor(140, 155, 170);
    doc.text(data.clientAddress, margin + 22, cardY + 96);
  }

  // Metadata strip inside card
  doc.setDrawColor(45, 54, 66);
  doc.line(margin + 22, cardY + 114, pageWidth - margin - 22, cardY + 114);
  doc.setFontSize(8.5);
  doc.setTextColor(140, 155, 170);
  doc.text(`Ref: ${data.proposalNumber}`, margin + 22, cardY + 136);
  doc.text(`Date: ${data.date}`, margin + 220, cardY + 136);
  doc.text(`Valid for: ${data.validDays} Days`, pageWidth - margin - 22, cardY + 136, { align: "right" });

  // Cover Bottom Info
  doc.setDrawColor(45, 54, 66);
  doc.line(margin, pageHeight - 76, pageWidth - margin, pageHeight - 76);
  doc.setFontSize(8.5);
  doc.setTextColor(242, 243, 238);
  doc.text("https://vinslab.my.id", margin, pageHeight - 52);
  doc.setTextColor(140, 155, 170);
  doc.text("Surabaya, East Java, Indonesia  ·  +62 895-6380-40894", pageWidth - margin, pageHeight - 52, {
    align: "right",
  });

  // =========================================================================
  // PAGE 2 — EXECUTIVE SUMMARY, SCOPE OF WORK & TIMELINE
  // =========================================================================
  doc.addPage();
  drawContentHeader("01 // EXECUTIVE SUMMARY & SCOPE");

  let y = 98;
  doc.setTextColor(16, 18, 22);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("01. Ringkasan Eksekutif & Tujuan Proyek", margin, y);
  doc.setFillColor(215, 255, 100);
  doc.rect(margin, y + 6, 40, 2.5, "F");
  y += 24;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(55, 65, 75);
  const summaryLines = doc.splitTextToSize(data.executiveSummary || "-", contentWidth);
  doc.text(summaryLines, margin, y);
  y += summaryLines.length * 14 + 22;

  // Scope of Work
  doc.setTextColor(16, 18, 22);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("02. Ruang Lingkup Pekerjaan (Scope of Work)", margin, y);
  doc.setFillColor(215, 255, 100);
  doc.rect(margin, y + 6, 40, 2.5, "F");
  y += 22;

  const validScopes = data.scopeItems.filter((s) => s.trim().length > 0);
  validScopes.forEach((item, idx) => {
    const itemLines = doc.splitTextToSize(item.trim(), contentWidth - 30);
    const boxH = Math.max(22, itemLines.length * 12 + 10);
    doc.setFillColor(idx % 2 === 0 ? 255 : 244, idx % 2 === 0 ? 255 : 246, idx % 2 === 0 ? 255 : 244);
    doc.setDrawColor(225, 228, 232);
    doc.rect(margin, y, contentWidth, boxH, "FD");
    doc.setFillColor(16, 18, 22);
    doc.rect(margin + 8, y + 8, 6, 6, "F");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(30, 38, 46);
    doc.text(itemLines, margin + 22, y + 14);
    y += boxH;
  });

  // Delivery Timeline
  y += 26;
  doc.setTextColor(16, 18, 22);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("03. Tahapan & Estimasi Jadwal Pelaksanaan", margin, y);
  doc.setFillColor(215, 255, 100);
  doc.rect(margin, y + 6, 40, 2.5, "F");
  y += 20;

  // Timeline Table Header
  doc.setFillColor(28, 34, 41);
  doc.rect(margin, y, contentWidth, 24, "F");
  doc.setTextColor(242, 243, 238);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text("TAHAP / FASE", margin + 10, y + 15);
  doc.text("DURASI", margin + 175, y + 15);
  doc.text("KELUARAN UTAMA (DELIVERABLES)", margin + 260, y + 15);
  y += 24;

  data.phases.forEach((ph, idx) => {
    const delLines = doc.splitTextToSize(ph.deliverables || "-", contentWidth - 270);
    const rowH = Math.max(28, delLines.length * 11 + 14);
    doc.setFillColor(idx % 2 === 0 ? 255 : 244, idx % 2 === 0 ? 255 : 246, idx % 2 === 0 ? 255 : 244);
    doc.setDrawColor(225, 228, 232);
    doc.rect(margin, y, contentWidth, rowH, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(16, 18, 22);
    doc.text(doc.splitTextToSize(ph.name, 155), margin + 10, y + 15);

    doc.setFont("helvetica", "bold");
    doc.setTextColor(76, 107, 0);
    doc.text(ph.duration || "-", margin + 175, y + 15);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(75, 85, 95);
    doc.text(delLines, margin + 260, y + 15);
    y += rowH;
  });

  // =========================================================================
  // PAGE 3 — INVESTMENT BREAKDOWN (RAB), TERMS & SIGNATURE
  // =========================================================================
  doc.addPage();
  drawContentHeader("02 // INVESTMENT & AGREEMENT");

  y = 98;
  doc.setTextColor(16, 18, 22);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("04. Rincian Investasi Proyek (RAB)", margin, y);
  doc.setFillColor(215, 255, 100);
  doc.rect(margin, y + 6, 40, 2.5, "F");
  y += 20;

  // RAB Table Header
  doc.setFillColor(28, 34, 41);
  doc.rect(margin, y, contentWidth, 24, "F");
  doc.setTextColor(242, 243, 238);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text("ITEM / MODUL", margin + 10, y + 15);
  doc.text("QTY", margin + 315, y + 15, { align: "center" });
  doc.text("HARGA SATUAN", margin + 405, y + 15, { align: "right" });
  doc.text("SUBTOTAL", pageWidth - margin - 10, y + 15, { align: "right" });
  y += 24;

  let subtotal = 0;
  data.costItems.forEach((item, idx) => {
    const lineTotal = (Number(item.qty) || 1) * (Number(item.unitPrice) || 0);
    subtotal += lineTotal;
    const descLines = item.description ? doc.splitTextToSize(item.description, 275) : [];
    const rowH = Math.max(28, 18 + descLines.length * 10 + 8);

    doc.setFillColor(idx % 2 === 0 ? 255 : 244, idx % 2 === 0 ? 255 : 246, idx % 2 === 0 ? 255 : 244);
    doc.setDrawColor(225, 228, 232);
    doc.rect(margin, y, contentWidth, rowH, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(16, 18, 22);
    doc.text(item.name || "-", margin + 10, y + 15);

    if (descLines.length > 0) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.setTextColor(100, 112, 124);
      doc.text(descLines, margin + 10, y + 26);
    }

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(55, 65, 75);
    doc.text(String(item.qty || 1), margin + 315, y + 15, { align: "center" });
    doc.text(formatIdr(item.unitPrice || 0), margin + 405, y + 15, { align: "right" });

    doc.setFont("helvetica", "bold");
    doc.setTextColor(16, 18, 22);
    doc.text(formatIdr(lineTotal), pageWidth - margin - 10, y + 15, { align: "right" });
    y += rowH;
  });

  // Totals Box
  const discount = Math.max(0, Number(data.discountAmount) || 0);
  const afterDiscount = Math.max(0, subtotal - discount);
  const ppn = data.includePpn ? Math.round(afterDiscount * 0.11) : 0;
  const grandTotal = afterDiscount + ppn;

  y += 10;
  const totX = pageWidth - margin - 230;
  const totW = 230;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(82, 96, 109);
  doc.text("Subtotal", totX, y + 12);
  doc.setTextColor(16, 18, 22);
  doc.text(formatIdr(subtotal), pageWidth - margin - 10, y + 12, { align: "right" });
  y += 18;

  if (discount > 0) {
    doc.setTextColor(82, 96, 109);
    doc.text("Diskon", totX, y + 10);
    doc.setTextColor(180, 40, 40);
    doc.text(`- ${formatIdr(discount)}`, pageWidth - margin - 10, y + 10, { align: "right" });
    y += 18;
  }

  if (data.includePpn) {
    doc.setTextColor(82, 96, 109);
    doc.text("PPN (11%)", totX, y + 10);
    doc.setTextColor(16, 18, 22);
    doc.text(formatIdr(ppn), pageWidth - margin - 10, y + 10, { align: "right" });
    y += 18;
  }

  // Grand Total Highlight Bar
  doc.setFillColor(16, 18, 22);
  doc.rect(totX - 10, y + 2, totW + 10, 32, "F");
  doc.setFillColor(215, 255, 100);
  doc.rect(totX - 10, y + 2, 4, 32, "F");
  doc.setTextColor(242, 243, 238);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("TOTAL INVESTASI", totX + 4, y + 21);
  doc.setTextColor(215, 255, 100);
  doc.setFontSize(12);
  doc.text(formatIdr(grandTotal), pageWidth - margin - 10, y + 22, { align: "right" });

  // Payment Terms & Warranty
  y += 56;
  doc.setTextColor(16, 18, 22);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("05. Termin Pembayaran & Garansi", margin, y);
  doc.setFillColor(215, 255, 100);
  doc.rect(margin, y + 5, 36, 2, "F");
  y += 20;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(55, 65, 75);
  data.paymentTerms
    .filter((t) => t.trim())
    .forEach((term) => {
      const lines = doc.splitTextToSize(`•  ${term.trim()}`, contentWidth);
      doc.text(lines, margin, y);
      y += lines.length * 12 + 4;
    });

  if (data.warrantyNote.trim()) {
    y += 4;
    const wLines = doc.splitTextToSize(`Garansi & Dukungan: ${data.warrantyNote.trim()}`, contentWidth);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(16, 18, 22);
    doc.text(wLines, margin, y);
    y += wLines.length * 12 + 12;
  }

  // Formal 2-Column Signature Block
  const sigY = Math.max(y + 24, 650);
  const colW = (contentWidth - 40) / 2;

  // Left: Vinslab
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(90, 102, 114);
  doc.text("Hormat Kami,", margin, sigY);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(16, 18, 22);
  doc.text("Vinslab Teknologi Indonesia", margin, sigY + 13);

  doc.setDrawColor(180, 188, 196);
  doc.line(margin, sigY + 72, margin + colW - 20, sigY + 72);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text(data.signerName || "M. Kevin Pradita Ramadhan Hidayat", margin, sigY + 86);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(90, 102, 114);
  doc.text(data.signerTitle || "Founder & Principal Engineer", margin, sigY + 98);

  // Right: Client Approval
  const rightX = margin + colW + 40;
  doc.setTextColor(90, 102, 114);
  doc.text("Disetujui Oleh,", rightX, sigY);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(16, 18, 22);
  doc.text(data.clientCompany || "Pihak Klien", rightX, sigY + 13);

  doc.setDrawColor(180, 188, 196);
  doc.line(rightX, sigY + 72, rightX + colW - 20, sigY + 72);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text(data.clientPic || "( ........................................ )", rightX, sigY + 86);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(90, 102, 114);
  doc.text(data.clientPosition || "Authorized Representative", rightX, sigY + 98);

  // Add Footers to Page 2 & 3
  doc.setPage(2);
  drawContentFooter(2, 3);
  doc.setPage(3);
  drawContentFooter(3, 3);

  const safeSlug = (data.clientCompany || "client")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  doc.save(`proposal-vinlabs-${safeSlug}.pdf`);
}
