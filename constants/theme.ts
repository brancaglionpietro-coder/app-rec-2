export const colors = {
  background: ["#0f0c29", "#302b63", "#24243e"] as const,
  glassFill: "rgba(255,255,255,0.14)",
  glassBorder: "rgba(255,255,255,0.35)",
  textPrimary: "#ffffff",
  textSecondary: "rgba(255,255,255,0.65)",
  accent: "#7dd3fc",
};

export const operations = {
  soma: { symbol: "+", label: "Soma", accent: "#7dd3fc" },
  subtracao: { symbol: "−", label: "Subtração", accent: "#c4b5fd" },
  multiplicacao: { symbol: "×", label: "Multiplicação", accent: "#f9a8d4" },
  divisao: { symbol: "÷", label: "Divisão", accent: "#86efac" },
};
