// MetaForge API Client for Arc Raiders Items

const METAFORGE_API_BASE = "https://metaforge.app/api/arc-raiders";

export interface MetaForgeItem {
  id: string;
  name: string;
  description: string | null;
  item_type: string;
  icon: string;
  rarity: string;
  value: number;
  workbench: string | null;
  stat_block: {
    weight: number;
    stackSize: number;
    [key: string]: number | string;
  };
  flavor_text: string | null;
  subcategory: string | null;
  loot_area: string | null;
}

export interface MetaForgeResponse {
  data: MetaForgeItem[];
  maxValue: number;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

// Cache for items
let cachedItems: MetaForgeItem[] | null = null;
let cacheTimestamp: number = 0;
const CACHE_DURATION = 1000 * 60 * 60; // 1 hour

export async function fetchAllItems(): Promise<MetaForgeItem[]> {
  // Return cached data if still valid
  if (cachedItems && Date.now() - cacheTimestamp < CACHE_DURATION) {
    return cachedItems;
  }

  const allItems: MetaForgeItem[] = [];
  let page = 1;
  let hasMore = true;

  while (hasMore) {
    const response = await fetch(
      `${METAFORGE_API_BASE}/items?limit=100&page=${page}`,
      {
        next: { revalidate: 3600 }, // Cache for 1 hour in Next.js
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch items: ${response.statusText}`);
    }

    const data: MetaForgeResponse = await response.json();
    allItems.push(...data.data);

    hasMore = data.pagination.hasNextPage;
    page++;

    // Safety limit
    if (page > 10) break;
  }

  // Update cache
  cachedItems = allItems;
  cacheTimestamp = Date.now();

  return allItems;
}

// Map MetaForge item types to our categories
export function mapItemType(itemType: string): string {
  const typeMap: Record<string, string> = {
    "Recyclable": "recyclable",
    "Refined Material": "refined",
    "Advanced Material": "refined",
    "Basic Material": "basic",
    "Nature": "nature",
    "Topside Material": "topside",
    "Trinket": "trinket",
    "Quest Item": "quest",
    "Key": "quest",
    "Consumable": "consumable",
    "Quick Use": "consumable",
    "Weapon": "weapon",
    "Modification": "modification",
    "Blueprint": "blueprint",
    "Armor": "armor",
    "Backpack": "equipment",
    "Misc": "misc",
  };

  return typeMap[itemType] || "misc";
}

// Map MetaForge rarity to our format
export function mapRarity(rarity: string): "common" | "uncommon" | "rare" | "epic" {
  const rarityMap: Record<string, "common" | "uncommon" | "rare" | "epic"> = {
    "Common": "common",
    "Uncommon": "uncommon",
    "Rare": "rare",
    "Epic": "epic",
    "Legendary": "epic",
  };

  return rarityMap[rarity] || "common";
}




