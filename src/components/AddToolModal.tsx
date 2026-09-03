import { useState } from "react";
import { X, Plus } from "lucide-react";
import type { Tool } from "../types";

interface AddToolModalProps {
  onClose: () => void;
  onAdd: (tool: Tool) => void;
}

const COLORS = [
  "#6366f1", "#8b5cf6", "#ec4899", "#ef4444",
  "#f97316", "#eab308", "#22c55e", "#14b8a6",
  "#06b6d4", "#3b82f6",
];

export function AddToolModal({ onClose, onAdd }: AddToolModalProps) {
  const [form, setForm] = useState({
    name: "",
    description: "",
    url: "",
    category: "",
    icon: "",
    color: COLORS[0],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.url || !form.category) return;

    let url = form.url.trim();
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      url = "https://" + url;
    }

    onAdd({
      id: crypto.randomUUID(),
      ...form,
      url,
    });
    onClose();
  };

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal-form" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Adicionar Ferramenta</h2>
          <button className="modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label className="form-label">Nome *</label>
            <input className="form-input" placeholder="Ex: Gerador de Relatórios" value={form.name} onChange={set("name")} required />
          </div>

          <div className="form-group">
            <label className="form-label">URL *</label>
            <input className="form-input" placeholder="https://minha-ferramenta.vercel.app" value={form.url} onChange={set("url")} required />
          </div>

          <div className="form-group">
            <label className="form-label">Categoria *</label>
            <input className="form-input" placeholder="Ex: Produtividade, Engenharia..." value={form.category} onChange={set("category")} required />
          </div>

          <div className="form-group">
            <label className="form-label">Descrição</label>
            <textarea className="form-input form-textarea" placeholder="Breve descrição da ferramenta..." value={form.description} onChange={set("description")} rows={3} />
          </div>

          <div className="form-group">
            <label className="form-label">Ícone (emoji)</label>
            <input className="form-input" placeholder="🛠️" value={form.icon} onChange={set("icon")} maxLength={4} />
          </div>

          <div className="form-group">
            <label className="form-label">Cor</label>
            <div className="color-picker">
              {COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`color-swatch ${form.color === c ? "selected" : ""}`}
                  style={{ background: c }}
                  onClick={() => setForm((f) => ({ ...f, color: c }))}
                />
              ))}
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn btn-primary" style={{ background: form.color }}>
              <Plus size={15} />
              Adicionar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
