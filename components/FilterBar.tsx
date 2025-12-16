"use client";

import { FilterState, CATEGORY_LABELS, RARITY_LABELS, ItemCategory, ItemRarity, HIDDEN_BY_DEFAULT, ItemRecommendation, RECOMMENDATION_CONFIG } from "@/types";
import { useLanguage } from "@/contexts/LanguageContext";

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

export function FilterBar({ filters, onFilterChange }: FilterBarProps) {
  const { language, t } = useLanguage();

  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    onFilterChange({ ...filters, [key]: value });
  };

  // Filter out hidden categories from dropdown
  const visibleCategories = Object.entries(CATEGORY_LABELS).filter(
    ([key]) => !HIDDEN_BY_DEFAULT.includes(key as ItemCategory) || 
               (key === "weapon" && filters.showWeapons) ||
               ((key === "blueprint" || key === "modification") && filters.showBlueprints)
  );

  return (
    <div className="flex flex-wrap gap-4 p-4 bg-slate-800/30 rounded-xl border border-slate-700/50 backdrop-blur-sm">
      {/* Category Filter */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">
          {t("Category", "Kategorie")}
        </label>
        <select
          value={filters.category}
          onChange={(e) => updateFilter("category", e.target.value as ItemCategory | "all")}
          className="px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-slate-200
                     focus:outline-none focus:border-cyan-500 cursor-pointer min-w-[140px]"
        >
          <option value="all">{t("All", "Alle")}</option>
          {visibleCategories.map(([key, labels]) => (
            <option key={key} value={key}>
              {language === "de" ? labels.de : labels.en}
            </option>
          ))}
        </select>
      </div>

      {/* Rarity Filter */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">
          {t("Rarity", "Seltenheit")}
        </label>
        <select
          value={filters.rarity}
          onChange={(e) => updateFilter("rarity", e.target.value as ItemRarity | "all")}
          className="px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-slate-200
                     focus:outline-none focus:border-cyan-500 cursor-pointer min-w-[140px]"
        >
          <option value="all">{t("All", "Alle")}</option>
          {Object.entries(RARITY_LABELS).map(([key, labels]) => (
            <option key={key} value={key}>
              {language === "de" ? labels.de : labels.en}
            </option>
          ))}
        </select>
      </div>

      {/* Recommendation Filter */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">
          {t("Recommendation", "Empfehlung")}
        </label>
        <select
          value={filters.recommendation}
          onChange={(e) => updateFilter("recommendation", e.target.value as ItemRecommendation)}
          className="px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-slate-200
                     focus:outline-none focus:border-cyan-500 cursor-pointer min-w-[140px]"
        >
          <option value="all">{t("All", "Alle")}</option>
          {(Object.entries(RECOMMENDATION_CONFIG) as [string, typeof RECOMMENDATION_CONFIG.sell][]).map(([key, config]) => (
            <option key={key} value={key}>
              {config.icon} {language === "de" ? config.de : config.en}
            </option>
          ))}
        </select>
      </div>

      {/* Show Weapons Toggle */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">
          {t("Weapons", "Waffen")}
        </label>
        <button
          onClick={() => updateFilter("showWeapons", !filters.showWeapons)}
          className={`px-3 py-2 border rounded-lg transition-all duration-200 min-w-[100px]
            ${filters.showWeapons 
              ? "bg-red-600/20 border-red-500/50 text-red-400" 
              : "bg-slate-800 border-slate-600 text-slate-400"
            }`}
        >
          {filters.showWeapons ? t("Shown", "Angezeigt") : t("Hidden", "Versteckt")}
        </button>
      </div>

      {/* Show Blueprints Toggle */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">
          {t("Blueprints", "Baupläne")}
        </label>
        <button
          onClick={() => updateFilter("showBlueprints", !filters.showBlueprints)}
          className={`px-3 py-2 border rounded-lg transition-all duration-200 min-w-[100px]
            ${filters.showBlueprints 
              ? "bg-blue-600/20 border-blue-500/50 text-blue-400" 
              : "bg-slate-800 border-slate-600 text-slate-400"
            }`}
        >
          {filters.showBlueprints ? t("Shown", "Angezeigt") : t("Hidden", "Versteckt")}
        </button>
      </div>

      {/* Reset Button */}
      <div className="flex flex-col gap-1.5 justify-end">
        <button
          onClick={() =>
            onFilterChange({
              search: filters.search,
              category: "all",
              rarity: "all",
              recommendation: "all",
              showWeapons: false,
              showBlueprints: false,
            })
          }
          className="px-4 py-2 bg-orange-600/20 border border-orange-500/50 rounded-lg text-orange-400
                     hover:bg-orange-600/30 hover:border-orange-500 transition-all duration-200
                     flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
          Reset
        </button>
      </div>
    </div>
  );
}
