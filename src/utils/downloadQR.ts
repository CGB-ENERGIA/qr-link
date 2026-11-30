import { jsPDF } from "jspdf";
import type { Tool } from "../types";

export function downloadPNG(canvas: HTMLCanvasElement, tool: Tool) {
  const link = document.createElement("a");
  link.download = `qr-${tool.name.toLowerCase().replace(/\s+/g, "-")}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export function downloadPDF(canvas: HTMLCanvasElement, tool: Tool) {
  const imgData = canvas.toDataURL("image/png");

  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a5" });
  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();

  // Background
  pdf.setFillColor(15, 23, 42);
  pdf.rect(0, 0, pageW, pageH, "F");

  // Accent bar top
  const hex = tool.color ?? "#6366f1";
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  pdf.setFillColor(r, g, b);
  pdf.rect(0, 0, pageW, 1.5, "F");

  // Icon: render emoji via canvas (jsPDF doesn't support Unicode emoji directly)
  const iconDiameterMm = 24;
  const iconX = pageW / 2 - iconDiameterMm / 2;
  const iconY = 16;

  if (tool.icon && /\p{Emoji_Presentation}/u.test(tool.icon)) {
    const emojiCanvas = document.createElement("canvas");
    emojiCanvas.width = 128;
    emojiCanvas.height = 128;
    const ctx = emojiCanvas.getContext("2d")!;
    // Colored circle background
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.beginPath();
    ctx.arc(64, 64, 64, 0, Math.PI * 2);
    ctx.fill();
    // Emoji centered
    ctx.font = "60px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(tool.icon, 64, 68);
    pdf.addImage(emojiCanvas.toDataURL("image/png"), "PNG", iconX, iconY, iconDiameterMm, iconDiameterMm);
  } else {
    // Colored circle with letter fallback
    pdf.setFillColor(r, g, b);
    pdf.circle(pageW / 2, iconY + iconDiameterMm / 2, iconDiameterMm / 2, "F");
    const label = tool.icon ?? tool.name[0].toUpperCase();
    pdf.setFontSize(14);
    pdf.setTextColor(255, 255, 255);
    pdf.text(label, pageW / 2, iconY + iconDiameterMm / 2 + 1.5, { align: "center", baseline: "middle" });
  }

  // Tool name (below icon circle which ends at ~40mm)
  pdf.setFontSize(18);
  pdf.setFont("helvetica", "bold");
  pdf.setTextColor(241, 245, 249);
  pdf.text(tool.name, pageW / 2, 50, { align: "center" });

  // Category
  pdf.setFontSize(9);
  pdf.setFont("helvetica", "normal");
  const catW = pdf.getTextWidth(tool.category) + 8;
  pdf.setFillColor(r, g, b);
  pdf.setGState(new (pdf as any).GState({ opacity: 0.15 }));
  pdf.roundedRect(pageW / 2 - catW / 2, 54, catW, 6, 1.5, 1.5, "F");
  pdf.setGState(new (pdf as any).GState({ opacity: 1 }));
  pdf.setTextColor(r, g, b);
  pdf.text(tool.category, pageW / 2, 57.8, { align: "center" });

  // Description
  if (tool.description) {
    pdf.setFontSize(9.5);
    pdf.setTextColor(148, 163, 184);
    const lines = pdf.splitTextToSize(tool.description, pageW - 24) as string[];
    pdf.text(lines, pageW / 2, 68, { align: "center" });
  }

  // QR white card
  const qrSize = 90;
  const qrX = (pageW - qrSize) / 2;
  const qrY = 82;
  pdf.setFillColor(255, 255, 255);
  pdf.roundedRect(qrX - 4, qrY - 4, qrSize + 8, qrSize + 8, 3, 3, "F");
  pdf.addImage(imgData, "PNG", qrX, qrY, qrSize, qrSize);

  // URL
  pdf.setFontSize(8);
  pdf.setTextColor(100, 116, 139);
  pdf.text(tool.url.replace("https://", ""), pageW / 2, qrY + qrSize + 12, { align: "center" });

  // Footer
  pdf.setFontSize(7.5);
  pdf.setTextColor(71, 85, 105);
  pdf.text("Escaneie o QR code para acessar", pageW / 2, pageH - 8, { align: "center" });

  pdf.save(`qr-${tool.name.toLowerCase().replace(/\s+/g, "-")}.pdf`);
}
