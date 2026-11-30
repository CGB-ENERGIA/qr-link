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
    id: "builtin-pops",
    name: "POPS",
    description: "Sistema POPS.",
    url: "https://pops-smoky.vercel.app/",
    category: "Sistemas",
    icon: "⚙️",
    color: "#f97316",
    builtin: true,
  },
  {
    id: "builtin-frota-abastecimento",
    name: "Frota - Abastecimento Externo",
    description: "Registro de abastecimento externo da frota de veículos.",
    url: "https://cgb-frota.vercel.app/abastecimento-externo",
    category: "Frota",
    icon: "⛽",
    color: "#22c55e",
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
