"use client";

import { useState, useMemo } from "react";
import { Item, FilterState, getItemRecommendation, RECOMMENDATION_CONFIG } from "@/types";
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
    recommendation: "all",
    showWeapons: false,
    showBlueprints: false,
  });

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      // Hide weapons/blueprints unless toggled
      if (!filters.showWeapons && item.category === "weapon") return false;
      if (!filters.showBlueprints && (item.category === "blueprint" || item.category === "modification")) return false;

      // Recommendation filter
      if (filters.recommendation !== "all") {
        const itemRec = getItemRecommendation(item.category);
        if (itemRec !== filters.recommendation) return false;
      }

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

  // Calculate counts for each recommendation
  const counts = useMemo(() => {
    const sell = items.filter(i => getItemRecommendation(i.category) === "sell").length;
    const recycle = items.filter(i => getItemRecommendation(i.category) === "recycle").length;
    const keep = items.filter(i => 
      getItemRecommendation(i.category) === "keep" && 
      !["weapon", "blueprint", "modification", "armor", "equipment"].includes(i.category)
    ).length;
    return { sell, recycle, keep };
  }, [items]);

  const resetFilters = () => {
    setFilters({
      search: "",
      category: "all",
      rarity: "all",
      recommendation: "all",
      showWeapons: false,
      showBlueprints: false,
    });
  };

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

      {/* Smart Filter / Loot Guide */}
      <div className="mb-8">
        <h2 className="text-center text-lg font-semibold text-slate-300 mb-4">
          🎯 {t("Loot Guide", "Loot Guide")}
        </h2>
        <div className="flex flex-wrap gap-3 justify-center">
          <button
            onClick={() => setFilters({ ...filters, recommendation: filters.recommendation === "sell" ? "all" : "sell", category: "all" })}
            className={`px-6 py-3 rounded-xl transition-all duration-200 flex items-center gap-2 font-medium
              ${filters.recommendation === "sell" 
                ? "bg-green-600/40 border-2 border-green-400 text-green-300 shadow-lg shadow-green-500/20" 
                : "bg-green-600/20 border border-green-500/50 text-green-400 hover:bg-green-600/30 hover:border-green-500"
              }`}
          >
            <span>💰</span>
            {t("Sell", "Verkaufen")} ({counts.sell})
          </button>
          <button
            onClick={() => setFilters({ ...filters, recommendation: filters.recommendation === "recycle" ? "all" : "recycle", category: "all" })}
            className={`px-6 py-3 rounded-xl transition-all duration-200 flex items-center gap-2 font-medium
              ${filters.recommendation === "recycle" 
                ? "bg-cyan-600/40 border-2 border-cyan-400 text-cyan-300 shadow-lg shadow-cyan-500/20" 
                : "bg-cyan-600/20 border border-cyan-500/50 text-cyan-400 hover:bg-cyan-600/30 hover:border-cyan-500"
              }`}
          >
            <span>♻️</span>
            {t("Recycle", "Recyceln")} ({counts.recycle})
          </button>
          <button
            onClick={() => setFilters({ ...filters, recommendation: filters.recommendation === "keep" ? "all" : "keep", category: "all" })}
            className={`px-6 py-3 rounded-xl transition-all duration-200 flex items-center gap-2 font-medium
              ${filters.recommendation === "keep" 
                ? "bg-orange-600/40 border-2 border-orange-400 text-orange-300 shadow-lg shadow-orange-500/20" 
                : "bg-orange-600/20 border border-orange-500/50 text-orange-400 hover:bg-orange-600/30 hover:border-orange-500"
              }`}
          >
            <span>🔧</span>
            {t("Keep for Crafting", "Behalten fürs Craften")} ({counts.keep})
          </button>
          {filters.recommendation !== "all" && (
            <button
              onClick={resetFilters}
              className="px-6 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-slate-400
                       hover:bg-slate-700 hover:text-slate-300 transition-all duration-200
                       flex items-center gap-2 font-medium"
            >
              <span>✕</span>
              {t("Show All", "Alle zeigen")}
            </button>
          )}
        </div>
      </div>

      {/* Info Box when filter active */}
      {filters.recommendation !== "all" && (
        <div className={`mb-6 p-4 rounded-xl border ${RECOMMENDATION_CONFIG[filters.recommendation].bgColor} ${RECOMMENDATION_CONFIG[filters.recommendation].borderColor}`}>
          <p className={`text-center ${RECOMMENDATION_CONFIG[filters.recommendation].color}`}>
            {filters.recommendation === "sell" && t(
              "💡 Trinkets are only good for selling - they have no crafting use!",
              "💡 Schmuckstücke sind nur zum Verkaufen da - sie haben keinen Crafting-Nutzen!"
            )}
            {filters.recommendation === "recycle" && t(
              "💡 These items can be recycled at a workbench for valuable materials!",
              "💡 Diese Items können an einer Werkbank recycelt werden für wertvolle Materialien!"
            )}
            {filters.recommendation === "keep" && t(
              "💡 Keep these items for crafting weapons, armor, consumables and more!",
              "💡 Behalte diese Items fürs Craften von Waffen, Rüstung, Verbrauchsgütern und mehr!"
            )}
          </p>
        </div>
      )}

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
          {t(
            "💰 Sell = Trinkets | ♻️ Recycle = Get materials | 🔧 Keep = Crafting ingredients",
            "💰 Verkaufen = Schmuckstücke | ♻️ Recyceln = Materialien | 🔧 Behalten = Crafting-Zutaten"
          )}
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
