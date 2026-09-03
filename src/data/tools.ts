import type { Tool } from "../types";

export const builtinTools: Tool[] = [
  {
    id: "builtin-frota-checklist",
    name: "Frota - Checklist",
    description: "Checklist diário de inspeção e controle da frota de veículos.",
    url: "https://cgb-frota.vercel.app/checklist",
    category: "Frota",
    icon: "🚛",
    color: "#22c55e",
    builtin: true,
  },
  {
    id: "builtin-qr-link",
    name: "QR Link",
    description: "Central de ferramentas e links com QR codes estáticos.",
    url: "https://qr-link-sable.vercel.app/",
    category: "Sistemas",
    icon: "🔗",
    color: "#6366f1",
    builtin: true,
  },
  {
    id: "builtin-poc-web",
    name: "POC Web",
    description: "Prova de conceito web mobile para visualização de projetos.",
    url: "https://poc-web-nine.vercel.app/mobile/#/",
    category: "Projetos",
    icon: "📱",
    color: "#3b82f6",
    builtin: true,
  },
];
