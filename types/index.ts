// Item categories based on MetaForge API
export type ItemCategory = 
  | "recyclable" 
  | "refined" 
  | "basic"
  | "nature" 
  | "topside" 
  | "trinket" 
  | "quest"
  | "consumable"
  | "weapon"
  | "modification"
  | "blueprint"
  | "armor"
  | "equipment"
  | "misc";

export type ItemRarity = "common" | "uncommon" | "rare" | "epic";

// Unified Item type (merged from API + translations)
export interface Item {
  id: string;
  name: string;
  nameDE?: string;
  description: string | null;
  category: ItemCategory;
  rarity: ItemRarity;
  icon: string;
  value: number;
  weight: number;
  stackSize: number;
  workbench: string | null;
  notes?: string;
  notesDE?: string;
}

export type ItemRecommendation = "sell" | "recycle" | "keep" | "all";

export interface FilterState {
  search: string;
  category: ItemCategory | "all";
  rarity: ItemRarity | "all";
  recommendation: ItemRecommendation;
  showWeapons: boolean;
  showBlueprints: boolean;
}

// Get recommendation for an item based on its category
export function getItemRecommendation(category: ItemCategory): "sell" | "recycle" | "keep" {
  if (category === "trinket") return "sell";
  if (category === "recyclable") return "recycle";
  return "keep";
}

export const RECOMMENDATION_CONFIG: Record<"sell" | "recycle" | "keep", { 
  en: string; 
  de: string; 
  color: string; 
  bgColor: string;
  borderColor: string;
  icon: string;
}> = {
  sell: { 
    en: "Safe to Sell", 
    de: "Verkaufen", 
    color: "text-green-400", 
    bgColor: "bg-green-500/20",
    borderColor: "border-green-500/30",
    icon: "💰"
  },
  recycle: { 
    en: "Recycle", 
    de: "Recyceln", 
    color: "text-cyan-400", 
    bgColor: "bg-cyan-500/20",
    borderColor: "border-cyan-500/30",
    icon: "♻️"
  },
  keep: { 
    en: "Keep for Crafting", 
    de: "Behalten", 
    color: "text-orange-400", 
    bgColor: "bg-orange-500/20",
    borderColor: "border-orange-500/30",
    icon: "🔧"
  },
};

export const CATEGORY_LABELS: Record<ItemCategory, { en: string; de: string }> = {
  recyclable: { en: "Recyclable", de: "Recycelbar" },
  refined: { en: "Refined", de: "Veredelt" },
  basic: { en: "Basic", de: "Basis" },
  nature: { en: "Nature", de: "Natur" },
  topside: { en: "Topside", de: "Topside" },
  trinket: { en: "Trinket", de: "Schmuckstück" },
  quest: { en: "Quest", de: "Quest" },
  consumable: { en: "Consumable", de: "Verbrauchsgut" },
  weapon: { en: "Weapon", de: "Waffe" },
  modification: { en: "Modification", de: "Modifikation" },
  blueprint: { en: "Blueprint", de: "Bauplan" },
  armor: { en: "Armor", de: "Rüstung" },
  equipment: { en: "Equipment", de: "Ausrüstung" },
  misc: { en: "Misc", de: "Sonstiges" },
};

export const RARITY_LABELS: Record<ItemRarity, { en: string; de: string }> = {
  common: { en: "Common", de: "Gewöhnlich" },
  uncommon: { en: "Uncommon", de: "Ungewöhnlich" },
  rare: { en: "Rare", de: "Selten" },
  epic: { en: "Epic", de: "Episch" },
};

export const RARITY_COLORS: Record<ItemRarity, string> = {
  common: "#9ca3af",
  uncommon: "#22c55e",
  rare: "#3b82f6",
  epic: "#a855f7",
};

// Categories that are safe to sell (trinkets mainly)
export const SAFE_TO_SELL_CATEGORIES: ItemCategory[] = ["trinket"];

// Categories to hide by default
export const HIDDEN_BY_DEFAULT: ItemCategory[] = ["weapon", "blueprint", "modification", "armor", "equipment"];
