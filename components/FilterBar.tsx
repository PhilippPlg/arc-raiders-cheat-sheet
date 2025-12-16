"use client";

import { FilterState, CATEGORY_LABELS, RARITY_LABELS, ItemCategory, ItemRarity } from "@/types";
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
          {Object.entries(CATEGORY_LABELS).map(([key, labels]) => (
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

      {/* Recyclable Filter */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">
          {t("Recyclable", "Recycelbar")}
        </label>
        <select
          value={filters.recyclable}
          onChange={(e) => updateFilter("recyclable", e.target.value as "all" | "yes" | "no")}
          className="px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-slate-200
                     focus:outline-none focus:border-cyan-500 cursor-pointer min-w-[140px]"
        >
          <option value="all">{t("All", "Alle")}</option>
          <option value="yes">{t("Yes", "Ja")}</option>
          <option value="no">{t("No", "Nein")}</option>
        </select>
      </div>

      {/* Safe to Sell Filter */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">
          {t("Safe to sell", "Sicher zu verkaufen")}
        </label>
        <select
          value={filters.safeToSell}
          onChange={(e) => updateFilter("safeToSell", e.target.value as "all" | "yes" | "no")}
          className="px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-slate-200
                     focus:outline-none focus:border-cyan-500 cursor-pointer min-w-[140px]"
        >
          <option value="all">{t("All", "Alle")}</option>
          <option value="yes">{t("Yes", "Ja")}</option>
          <option value="no">{t("No", "Nein")}</option>
        </select>
      </div>

      {/* Reset Button */}
      <div className="flex flex-col gap-1.5 justify-end">
        <button
          onClick={() =>
            onFilterChange({
              search: filters.search,
              category: "all",
              rarity: "all",
              recyclable: "all",
              safeToSell: "all",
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
