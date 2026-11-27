import { pdfText, type PdfLayout } from "@/lib/pdfLayout";

interface PdfSubject { name: string; grade: number | null; trend: string }
export function writeGradeTable(layout: PdfLayout, subjects: PdfSubject[]) {
  const { doc, cursor, margin, width } = layout;
  const columns = [width * 0.47, width * 0.18, width * 0.35];
  const row = (values: string[], isHeader = false) => {
    doc.setFont("helvetica", isHeader ? "bold" : "normal");
    doc.setFontSize(11);
    const lines = values.map((value, index) => doc.splitTextToSize(pdfText(value), columns[index] - 8) as string[]);
    const height = Math.max(...lines.map((cell) => cell.length)) * 5 + 6;
    layout.reserve(height);
    doc.setFont("helvetica", isHeader ? "bold" : "normal");
    doc.setFontSize(11);
    doc.setDrawColor(0, 0, 0);
    if (isHeader) {
      doc.setFillColor(245, 245, 245);
      doc.rect(margin, cursor.y - 4, width, height, "F");
    }
    let x = margin;
    lines.forEach((cell, index) => {
      cell.forEach((line, lineIndex) => doc.text(line, x + 4, cursor.y + 2 + lineIndex * 5));
      x += columns[index];
    });
    doc.setLineWidth(0.15);
    doc.line(margin, cursor.y - 4 + height, margin + width, cursor.y - 4 + height);
    cursor.y += height;
  };
  row(["Disciplina", "Nota / 10", "Evolução"], true);
  subjects.forEach((subject) => {
    if (cursor.y + 20 > doc.internal.pageSize.getHeight() - 24) {
      layout.reserve(30);
      row(["Disciplina", "Nota / 10", "Evolução"], true);
    }
    row([subject.name, subject.grade === null ? "Não informada" : subject.grade.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }), subject.trend]);
  });
  cursor.y += 4;
}
