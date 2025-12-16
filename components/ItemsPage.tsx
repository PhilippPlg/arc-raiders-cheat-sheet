"use client";

import { useState, useMemo } from "react";
import { Item, FilterState, SAFE_TO_SELL_CATEGORIES } from "@/types";
import { SearchBar } from "@/components/SearchBar";
import { FilterBar } from "@/components/FilterBar";
import { ItemGrid } from "@/components/ItemGrid";
import { Stats } from "@/components/Stats";
import { useLanguage } from "@/contexts/LanguageContext";

interface ItemsPageProps {
  items: Item[];
}

export function ItemsPage({ items }: ItemsPageProps) {
  const { language, t } = useLanguage();
  
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    category: "all",
    rarity: "all",
    showWeapons: false,
    showBlueprints: false,
  });

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      // Hide weapons/blueprints unless toggled
      if (!filters.showWeapons && item.category === "weapon") return false;
      if (!filters.showBlueprints && (item.category === "blueprint" || item.category === "modification")) return false;

      // Search filter - search in both languages
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const name = language === "de" && item.nameDE ? item.nameDE : item.name;
        const matchesSearch =
          name.toLowerCase().includes(searchLower) ||
          item.name.toLowerCase().includes(searchLower) ||
          item.notesDE?.toLowerCase().includes(searchLower) ||
          item.category.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      // Category filter
      if (filters.category !== "all" && item.category !== filters.category) {
        return false;
      }

      // Rarity filter
      if (filters.rarity !== "all" && item.rarity !== filters.rarity) {
        return false;
      }

      return true;
    });
  }, [filters, items, language]);

  // Calculate safe to sell items
  const safeToSellItems = useMemo(() => 
    items.filter(item => SAFE_TO_SELL_CATEGORIES.includes(item.category)),
    [items]
  );

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-slate-200 to-orange-400 bg-clip-text text-transparent font-[family-name:var(--font-display)]">
          ARC RAIDERS
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          {t(
            "Item database with 500+ items, prices and crafting info",
            "Item-Datenbank mit 500+ Items, Preisen und Crafting-Infos"
          )}
        </p>
        <p className="text-sm text-cyan-500 mt-2">
          {t("Powered by MetaForge API", "Powered by MetaForge API")} • {items.length} Items
        </p>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3 justify-center mb-8">
        <button
          onClick={() => setFilters({ ...filters, category: "trinket", rarity: "all" })}
          className="px-6 py-3 bg-green-600/20 border border-green-500/50 rounded-xl text-green-400
                     hover:bg-green-600/30 hover:border-green-500 transition-all duration-200
                     flex items-center gap-2 font-medium"
        >
          <span>💰</span>
          {t("Safe to sell", "Sicher verkaufbar")} ({safeToSellItems.length})
        </button>
        <button
          onClick={() => setFilters({ ...filters, category: "recyclable", rarity: "all" })}
          className="px-6 py-3 bg-cyan-600/20 border border-cyan-500/50 rounded-xl text-cyan-400
                     hover:bg-cyan-600/30 hover:border-cyan-500 transition-all duration-200
                     flex items-center gap-2 font-medium"
        >
          <span>♻️</span>
          {t("Recyclable", "Recycelbar")}
        </button>
        <button
          onClick={() => setFilters({ ...filters, category: "topside", rarity: "all" })}
          className="px-6 py-3 bg-purple-600/20 border border-purple-500/50 rounded-xl text-purple-400
                     hover:bg-purple-600/30 hover:border-purple-500 transition-all duration-200
                     flex items-center gap-2 font-medium"
        >
          <span>⚡</span>
          {t("ARC Materials", "ARC-Materialien")}
        </button>
        <button
          onClick={() => setFilters({ ...filters, category: "nature", rarity: "all" })}
          className="px-6 py-3 bg-emerald-600/20 border border-emerald-500/50 rounded-xl text-emerald-400
                     hover:bg-emerald-600/30 hover:border-emerald-500 transition-all duration-200
                     flex items-center gap-2 font-medium"
        >
          <span>🌿</span>
          {t("Nature", "Natur")}
        </button>
      </div>

      {/* Stats */}
      <div className="mb-8">
        <Stats items={items} filteredCount={filteredItems.length} />
      </div>

      {/* Search */}
      <div className="flex justify-center mb-6">
        <SearchBar
          value={filters.search}
          onChange={(search) => setFilters({ ...filters, search })}
        />
      </div>

      {/* Filters */}
      <div className="mb-8">
        <FilterBar filters={filters} onFilterChange={setFilters} />
      </div>

      {/* Item Grid */}
      <ItemGrid items={filteredItems} />

      {/* Footer Info */}
      <div className="mt-12 text-center text-slate-500 text-sm">
        <p>
          💡 <span className="text-green-400">{t("Trinkets", "Schmuckstücke")}</span> = {t("Safe to sell", "Sicher zu verkaufen")} |{" "}
          <span className="text-purple-400">{t("ARC Materials", "ARC-Materialien")}</span> = {t("Keep for crafting", "Behalten für Crafting")}
        </p>
        <p className="mt-2">
          {t(
            "Data from MetaForge API. Arc Raiders Early Access.",
            "Daten von MetaForge API. Arc Raiders Early Access."
          )}
        </p>
      </div>
    </div>
  );
}

