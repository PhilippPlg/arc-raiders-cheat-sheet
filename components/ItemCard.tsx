"use client";

import { Item, CATEGORY_LABELS, RARITY_LABELS, RARITY_COLORS } from "@/types";
import { useLanguage } from "@/contexts/LanguageContext";
import { ItemImage } from "./ItemImage";

interface ItemCardProps {
  item: Item;
}

export function ItemCard({ item }: ItemCardProps) {
  const { language, t } = useLanguage();
  const rarityColor = RARITY_COLORS[item.rarity];

  const itemName = language === "de" ? item.nameDE : item.name;
  const itemNotes = language === "de" ? item.notesDE : item.notes;
  const itemUsedFor = language === "de" ? item.usedForDE : item.usedFor;
  const categoryLabel = language === "de" ? CATEGORY_LABELS[item.category].de : CATEGORY_LABELS[item.category].en;
  const rarityLabel = language === "de" ? RARITY_LABELS[item.rarity].de : RARITY_LABELS[item.rarity].en;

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
            imageUrl={item.imageUrl}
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
              {item.safeToSell ? (
                <span className="px-2 py-0.5 text-xs font-medium bg-green-500/20 text-green-400 rounded-full border border-green-500/30 whitespace-nowrap">
                  {t("Sell ✓", "Verkaufen ✓")}
                </span>
              ) : (
                <span className="px-2 py-0.5 text-xs font-medium bg-red-500/20 text-red-400 rounded-full border border-red-500/30 whitespace-nowrap">
                  {t("Keep!", "Behalten!")}
                </span>
              )}
            </div>
            
            {/* Price directly under title */}
            <div className="flex items-center gap-1 mt-1">
              <span className="text-yellow-400 font-bold text-sm">
                {item.sellPrice > 0 ? `$${item.sellPrice.toLocaleString("en-US")}` : t("Not sellable", "Nicht verkaufbar")}
              </span>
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
          {item.recyclable && (
            <span className="px-2 py-0.5 text-xs font-medium bg-cyan-500/20 text-cyan-400 rounded-full border border-cyan-500/30">
              ♻ {t("Recyclable", "Recycelbar")}
            </span>
          )}
        </div>

        {/* Recycle Result */}
        {item.recyclable && item.recycleResult && item.recycleResult.length > 0 && (
          <div className="mb-3">
            <span className="text-slate-400 text-sm block mb-1">{t("Recycle Result:", "Recycling-Ergebnis:")}</span>
            <div className="flex flex-wrap gap-1">
              {item.recycleResult.map((result, index) => (
                <span
                  key={index}
                  className="px-2 py-0.5 text-xs bg-cyan-900/30 text-cyan-300 rounded border border-cyan-700/30"
                >
                  {result.amount}x {language === "de" ? result.itemDE : result.item}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Used For */}
        {itemUsedFor && itemUsedFor.length > 0 && (
          <div className="mb-3">
            <span className="text-slate-400 text-sm block mb-1">{t("Used for:", "Verwendet für:")}</span>
            <div className="flex flex-wrap gap-1">
              {itemUsedFor.map((use, index) => (
                <span
                  key={index}
                  className="px-2 py-0.5 text-xs bg-purple-900/30 text-purple-300 rounded border border-purple-700/30"
                >
                  {use}
                </span>
              ))}
            </div>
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
