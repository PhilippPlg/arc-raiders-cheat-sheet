import { fetchAllItems, mapItemType, mapRarity, MetaForgeItem } from "./api";
import { translations } from "@/data/translations";
import { Item, ItemCategory, ItemRarity, HIDDEN_BY_DEFAULT } from "@/types";

// Transform MetaForge item to our unified Item type
function transformItem(apiItem: MetaForgeItem): Item {
  const translation = translations[apiItem.id];
  const category = mapItemType(apiItem.item_type) as ItemCategory;
  const rarity = mapRarity(apiItem.rarity) as ItemRarity;

  return {
    id: apiItem.id,
    name: apiItem.name,
    nameDE: translation?.name,
    description: apiItem.description,
    category,
    rarity,
    icon: apiItem.icon,
    value: apiItem.value || 0,
    weight: apiItem.stat_block?.weight || 0,
    stackSize: apiItem.stat_block?.stackSize || 1,
    workbench: apiItem.workbench,
    notesDE: translation?.notes,
  };
}

// Get all items (merged with translations)
export async function getAllItems(): Promise<Item[]> {
  const apiItems = await fetchAllItems();
  return apiItems.map(transformItem);
}

// Get items filtered for display (excludes weapons/blueprints by default)
export async function getDisplayItems(includeHidden = false): Promise<Item[]> {
  const allItems = await getAllItems();
  
  if (includeHidden) {
    return allItems;
  }

  return allItems.filter(item => !HIDDEN_BY_DEFAULT.includes(item.category));
}

// Get items by category
export async function getItemsByCategory(category: ItemCategory): Promise<Item[]> {
  const allItems = await getAllItems();
  return allItems.filter(item => item.category === category);
}

// Search items
export function searchItems(items: Item[], query: string, language: "en" | "de" = "en"): Item[] {
  const lowerQuery = query.toLowerCase();
  
  return items.filter(item => {
    const name = language === "de" && item.nameDE ? item.nameDE : item.name;
    const notes = language === "de" && item.notesDE ? item.notesDE : "";
    
    return (
      name.toLowerCase().includes(lowerQuery) ||
      item.name.toLowerCase().includes(lowerQuery) ||
      notes.toLowerCase().includes(lowerQuery) ||
      item.category.toLowerCase().includes(lowerQuery)
    );
  });
}




