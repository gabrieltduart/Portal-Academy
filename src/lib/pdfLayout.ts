import type { jsPDF } from "jspdf";
import { DEFAULT_PLATFORM_NAME } from "@/constants/platformBrand";

export function pdfText(value: string): string {
  return value.replace(/[–—]/g, "-").replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/[^\u0020-\u00FF\n]/g, "").replace(/ {2,}/g, " ").trim();
}

export function createPdfLayout(doc: jsPDF, studentName: string, brandName = DEFAULT_PLATFORM_NAME) {
  const margin = 18;
  const width = doc.internal.pageSize.getWidth() - margin * 2;
  const cursor = { y: 36 };
  const header = () => {
    doc.setTextColor(0, 0, 0);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    const label = pdfText(brandName);
    const labelWidth = doc.getTextWidth(label);
    if (labelWidth > width) doc.setFontSize(Math.max(8, 16 * width / labelWidth));
    doc.text(label, margin, 17);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text("Boletim de acompanhamento escolar", margin, 24);
    doc.setDrawColor(0, 0, 0);
    doc.setLineWidth(0.3);
    doc.line(margin, 28, margin + width, 28);
    cursor.y = 36;
  };
  const reserve = (height: number) => {
    if (cursor.y + height > doc.internal.pageSize.getHeight() - 24) {
      doc.addPage();
      header();
    }
  };
  const paragraph = (value: string, size = 11, bold = false) => {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);
    const lines = doc.splitTextToSize(pdfText(value), width) as string[];
    lines.forEach((line) => {
      reserve(6);
      doc.setFont("helvetica", bold ? "bold" : "normal");
      doc.setFontSize(size);
      doc.text(line, margin, cursor.y);
      cursor.y += 6;
    });
    cursor.y += 2;
  };
  const heading = (label: string) => {
    reserve(24);
    cursor.y += 5;
    paragraph(label, 13, true);
  };
  const finish = () => {
    const pages = doc.getNumberOfPages();
    for (let page = 1; page <= pages; page += 1) {
      doc.setPage(page);
      const bottom = doc.internal.pageSize.getHeight() - 15;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(0, 0, 0);
      doc.text(pdfText(studentName).slice(0, 70), margin, bottom);
      doc.text(`Página ${page} de ${pages}`, margin + width, bottom, { align: "right" });
      doc.text("Uso familiar e escolar. Contém informações pessoais do aluno.", margin, bottom + 5);
    }
  };
  header();
  return { doc, margin, width, cursor, reserve, paragraph, heading, finish };
}

export type PdfLayout = ReturnType<typeof createPdfLayout>;
