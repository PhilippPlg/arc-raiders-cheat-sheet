export type ItemCategory = 
  | "recyclable" 
  | "refined" 
  | "nature" 
  | "topside" 
  | "trinket" 
  | "quest"
  | "basic";

export type ItemRarity = "common" | "uncommon" | "rare" | "epic";

export interface RecycleResult {
  item: string;
  itemDE: string;
  amount: number;
}

export interface Item {
  id: string;
  name: string;
  nameDE: string;
  category: ItemCategory;
  rarity: ItemRarity;
  recyclable: boolean;
  recycleResult?: RecycleResult[];
  sellPrice: number;
  safeToSell: boolean;
  usedFor?: string[];
  usedForDE?: string[];
  notes?: string;
  notesDE?: string;
  imageUrl?: string;
}

export interface FilterState {
  search: string;
  category: ItemCategory | "all";
  rarity: ItemRarity | "all";
  recyclable: "all" | "yes" | "no";
  safeToSell: "all" | "yes" | "no";
}

export const CATEGORY_LABELS: Record<ItemCategory, { en: string; de: string }> = {
  recyclable: { en: "Recyclable", de: "Recycelbar" },
  refined: { en: "Refined", de: "Veredelt" },
  nature: { en: "Nature", de: "Natur" },
  topside: { en: "Topside", de: "Topside" },
  trinket: { en: "Trinket", de: "Schmuckstück" },
  quest: { en: "Quest", de: "Quest" },
  basic: { en: "Basic", de: "Basis" },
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
