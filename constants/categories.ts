export const CATEGORIES = [
  { id: "income-generating", label: "Income Generating", short: "Income", description: "High-leverage skills that pay fast" },
  { id: "it-coding", label: "IT & Coding", short: "IT & Code", description: "Software, AI, cloud and data" },
  { id: "raw-material", label: "Raw Material & Craft", short: "Craft", description: "Hand-made and material-based crafts" },
  { id: "trades-services", label: "Trades & Services", short: "Trades", description: "Skilled trades with chronic demand" },
  { id: "creative-media", label: "Creative & Digital Media", short: "Creative", description: "Design, video, and creative pro work" },
] as const;

export type CategoryId = typeof CATEGORIES[number]["id"];

export const categoryLabel = (id: string) =>
  CATEGORIES.find((c) => c.id === id)?.label ?? id;
