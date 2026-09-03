import { useState, useMemo } from "react";
import { Plus, Search, QrCode, Grid, List } from "lucide-react";
import { ToolCard } from "./components/ToolCard";
import { AddToolModal } from "./components/AddToolModal";
import { SistemaPage } from "./pages/Sistema";
import { builtinTools } from "./data/tools";
import type { Tool } from "./types";
import "./App.css";

if (window.location.pathname === "/sistema") {
  document.title = "Sistema · QR Link";
}

const STORAGE_KEY = "qr-link-extra-tools";

function loadExtraTools(): Tool[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return [];
}

function saveExtraTools(tools: Tool[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tools));
}

export default function App() {
  if (window.location.pathname === "/sistema") {
    return <SistemaPage />;
  }

  const [extraTools, setExtraTools] = useState<Tool[]>(loadExtraTools);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Todas");
  const [showAdd, setShowAdd] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const tools = useMemo(() => [...builtinTools, ...extraTools], [extraTools]);

  const categories = useMemo(
    () => ["Todas", ...new Set(tools.map((t) => t.category))],
    [tools]
  );

  const filtered = useMemo(() => {
    return tools.filter((t) => {
      const matchSearch =
        !search ||
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase()) ||
        t.url.toLowerCase().includes(search.toLowerCase());
      const matchCat = activeCategory === "Todas" || t.category === activeCategory;
      return matchSearch && matchCat;
    });
  }, [tools, search, activeCategory]);

  const addTool = (tool: Tool) => {
    const updated = [...extraTools, tool];
    setExtraTools(updated);
    saveExtraTools(updated);
  };

  const removeTool = (id: string) => {
    const updated = extraTools.filter((t) => t.id !== id);
    setExtraTools(updated);
    saveExtraTools(updated);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <div className="brand-icon">
              <QrCode size={22} />
            </div>
            <div>
              <h1 className="brand-name">QR Link</h1>
              <p className="brand-sub">Ferramentas &amp; Links</p>
            </div>
          </div>
          <button className="btn btn-primary add-btn" onClick={() => setShowAdd(true)}>
            <Plus size={16} />
            Adicionar
          </button>
        </div>
      </header>

      <main className="main">
        <div className="controls">
          <div className="search-wrap">
            <Search size={16} className="search-icon" />
            <input
              className="search-input"
              placeholder="Buscar ferramenta..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="view-toggle">
            <button
              className={`view-btn ${viewMode === "grid" ? "active" : ""}`}
              onClick={() => setViewMode("grid")}
              title="Grade"
            >
              <Grid size={16} />
            </button>
            <button
              className={`view-btn ${viewMode === "list" ? "active" : ""}`}
              onClick={() => setViewMode("list")}
              title="Lista"
            >
              <List size={16} />
            </button>
          </div>
        </div>

        <div className="categories">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`category-btn ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
              <span className="category-count">
                {cat === "Todas" ? tools.length : tools.filter((t) => t.category === cat).length}
              </span>
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="empty">
            <QrCode size={48} className="empty-icon" />
            <h3 className="empty-title">Nenhum resultado encontrado</h3>
            <p className="empty-sub">Tente ajustar a busca ou o filtro de categoria.</p>
          </div>
        ) : (
          <div className={`tools-grid ${viewMode === "list" ? "tools-list" : ""}`}>
            {filtered.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                onRemove={tool.builtin ? undefined : () => removeTool(tool.id)}
              />
            ))}
          </div>
        )}
      </main>

      {showAdd && <AddToolModal onClose={() => setShowAdd(false)} onAdd={addTool} />}
    </div>
  );
}
