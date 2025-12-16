"use client";

import { Item, CATEGORY_LABELS, RARITY_LABELS, RARITY_COLORS, SAFE_TO_SELL_CATEGORIES } from "@/types";
import { useLanguage } from "@/contexts/LanguageContext";
import { ItemImage } from "./ItemImage";

interface ItemCardProps {
  item: Item;
}

export function ItemCard({ item }: ItemCardProps) {
  const { language, t } = useLanguage();
  const rarityColor = RARITY_COLORS[item.rarity];

  const itemName = language === "de" && item.nameDE ? item.nameDE : item.name;
  const itemNotes = language === "de" ? item.notesDE : undefined;
  const categoryLabel = language === "de" ? CATEGORY_LABELS[item.category].de : CATEGORY_LABELS[item.category].en;
  const rarityLabel = language === "de" ? RARITY_LABELS[item.rarity].de : RARITY_LABELS[item.rarity].en;
  
  const isSafeToSell = SAFE_TO_SELL_CATEGORIES.includes(item.category);

  return (
    <div
      className="group relative bg-slate-800/40 backdrop-blur-sm rounded-xl border border-slate-700/50
                 hover:border-slate-600 hover:bg-slate-800/60 transition-all duration-300
                 overflow-hidden"
      style={{
        boxShadow: `0 0 20px -10px ${rarityColor}40`,
      }}
    >
      {/* Rarity Indicator */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ backgroundColor: rarityColor }}
      />

      <div className="p-4">
        {/* Header with Image */}
        <div className="flex gap-3 mb-3">
          {/* Item Image */}
          <ItemImage
            itemId={item.id}
            imageUrl={item.icon}
            itemName={itemName}
            category={item.category}
            rarity={item.rarity}
            size={64}
          />
          
          {/* Title and Status */}
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start gap-2">
              <h3 className="text-lg font-semibold text-slate-100 group-hover:text-cyan-400 transition-colors truncate">
                {itemName}
              </h3>
              {isSafeToSell ? (
                <span className="px-2 py-0.5 text-xs font-medium bg-green-500/20 text-green-400 rounded-full border border-green-500/30 whitespace-nowrap">
                  {t("Sell ✓", "Verkaufen ✓")}
                </span>
              ) : (
                <span className="px-2 py-0.5 text-xs font-medium bg-slate-500/20 text-slate-400 rounded-full border border-slate-500/30 whitespace-nowrap">
                  {t("Keep", "Behalten")}
                </span>
              )}
            </div>
            
            {/* Price directly under title */}
            <div className="flex items-center gap-2 mt-1">
              {item.value > 0 && (
                <span className="text-yellow-400 font-bold text-sm">
                  ${item.value.toLocaleString("en-US")}
                </span>
              )}
              {item.weight > 0 && (
                <span className="text-slate-500 text-xs">
                  {item.weight}kg
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          <span
            className="px-2 py-0.5 text-xs font-medium rounded-full"
            style={{
              backgroundColor: `${rarityColor}20`,
              color: rarityColor,
              border: `1px solid ${rarityColor}50`,
            }}
          >
            {rarityLabel}
          </span>
          <span className="px-2 py-0.5 text-xs font-medium bg-slate-700/50 text-slate-300 rounded-full border border-slate-600/50">
            {categoryLabel}
          </span>
          {item.category === "recyclable" && (
            <span className="px-2 py-0.5 text-xs font-medium bg-cyan-500/20 text-cyan-400 rounded-full border border-cyan-500/30">
              ♻ {t("Recyclable", "Recycelbar")}
            </span>
          )}
          {item.stackSize > 1 && (
            <span className="px-2 py-0.5 text-xs font-medium bg-slate-600/50 text-slate-300 rounded-full border border-slate-500/30">
              Stack: {item.stackSize}
            </span>
          )}
        </div>

        {/* Description */}
        {item.description && (
          <p className="text-sm text-slate-400 mb-2 line-clamp-2">
            {item.description}
          </p>
        )}

        {/* Workbench */}
        {item.workbench && (
          <div className="text-xs text-purple-400 mb-2">
            🔧 {t("Workbench:", "Werkbank:")} {item.workbench}
          </div>
        )}

        {/* Notes */}
        {itemNotes && (
          <div className="mt-3 pt-3 border-t border-slate-700/50">
            <p className="text-sm text-orange-400/90 italic">💡 {itemNotes}</p>
          </div>
        )}
      </div>
    </div>
  );
}
