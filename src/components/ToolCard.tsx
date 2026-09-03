import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { ExternalLink, QrCode, X, Copy, Check, Trash2 } from "lucide-react";
import type { Tool } from "../types";

interface ToolCardProps {
  tool: Tool;
  onRemove?: () => void;
}

export function ToolCard({ tool, onRemove }: ToolCardProps) {
  const [showQR, setShowQR] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyUrl = async () => {
    await navigator.clipboard.writeText(tool.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const accentColor = tool.color ?? "#6366f1";

  return (
    <>
      <div className="tool-card" style={{ "--accent": accentColor } as React.CSSProperties}>
        <div className="tool-card-header">
          <div className="tool-icon" style={{ background: accentColor }}>
            {tool.icon ? (
              <span className="tool-icon-emoji">{tool.icon}</span>
            ) : (
              <span className="tool-icon-letter">{tool.name[0]}</span>
            )}
          </div>
          <div className="tool-info">
            <h3 className="tool-name">{tool.name}</h3>
            <span className="tool-category">{tool.category}</span>
          </div>
        </div>

        <p className="tool-description">{tool.description}</p>

        <div className="tool-url">
          <span className="tool-url-text">{tool.url.replace("https://", "")}</span>
        </div>

        <div className="tool-actions">
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ background: accentColor }}
          >
            <ExternalLink size={15} />
            Abrir
          </a>
          <button className="btn btn-secondary" onClick={() => setShowQR(true)}>
            <QrCode size={15} />
            QR Code
          </button>
          <button className="btn btn-ghost" onClick={copyUrl} title="Copiar link">
            {copied ? <Check size={15} /> : <Copy size={15} />}
          </button>
          {onRemove && (
            <button className="btn btn-ghost btn-danger" onClick={onRemove} title="Remover">
              <Trash2 size={15} />
            </button>
          )}
        </div>
      </div>

      {showQR && (
        <div className="modal-overlay" onClick={() => setShowQR(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h2 className="modal-title">{tool.name}</h2>
                <p className="modal-subtitle">{tool.url}</p>
              </div>
              <button className="modal-close" onClick={() => setShowQR(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-qr">
              <div className="qr-wrapper" style={{ borderColor: accentColor }}>
                <QRCodeSVG
                  value={tool.url}
                  size={220}
                  fgColor="#0f172a"
                  bgColor="#ffffff"
                  level="H"
                  marginSize={2}
                />
              </div>
              <p className="qr-hint">Escaneie para acessar a ferramenta</p>
            </div>
            <div className="modal-footer">
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ background: accentColor, width: "100%", justifyContent: "center" }}
              >
                <ExternalLink size={15} />
                Abrir no navegador
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
