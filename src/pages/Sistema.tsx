import { QRCodeSVG, QRCodeCanvas } from "qrcode.react";
import { useRef } from "react";
import { downloadPNG, downloadPDF } from "../utils/downloadQR";
import type { Tool } from "../types";

const sistema: Tool = {
  id: "builtin-qr-link",
  name: "QR Link",
  description: "Central de ferramentas e links com QR codes estáticos.",
  url: "https://qr-link-sable.vercel.app/",
  category: "Sistemas",
  icon: "🔗",
  color: "#6366f1",
  builtin: true,
};

export function SistemaPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  return (
    <div className="sistema-page">
      <div className="sistema-card">
        <div className="sistema-header">
          <div className="tool-icon" style={{ background: sistema.color, width: 52, height: 52, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>
            {sistema.icon}
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>{sistema.name}</h2>
            <span className="tool-category">{sistema.category}</span>
          </div>
        </div>

        <p style={{ color: "var(--text-muted)", fontSize: 13, margin: "12px 0" }}>{sistema.description}</p>

        <div className="modal-qr">
          <div className="qr-wrapper" style={{ borderColor: sistema.color }}>
            <QRCodeSVG value={sistema.url} size={220} fgColor="#0f172a" bgColor="#ffffff" level="H" marginSize={2} />
          </div>
          <p className="qr-hint">Escaneie para acessar o sistema</p>
        </div>

        <div style={{ position: "absolute", opacity: 0, pointerEvents: "none", left: -9999 }}>
          <QRCodeCanvas ref={canvasRef} value={sistema.url} size={800} fgColor="#0f172a" bgColor="#ffffff" level="H" marginSize={2} />
        </div>

        <div className="modal-footer modal-footer-downloads" style={{ padding: "0 0 4px" }}>
          <a href={sistema.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ background: sistema.color, flex: 1, justifyContent: "center" }}>
            Abrir
          </a>
          <button className="btn btn-secondary" onClick={() => canvasRef.current && downloadPNG(canvasRef.current, sistema)}>PNG</button>
          <button className="btn btn-secondary" onClick={() => canvasRef.current && downloadPDF(canvasRef.current, sistema)}>PDF</button>
        </div>
      </div>
    </div>
  );
}
