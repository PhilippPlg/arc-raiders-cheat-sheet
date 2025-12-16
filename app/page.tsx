"use client";

import { useState, useMemo } from "react";
import { items } from "@/data/items";
import { FilterState } from "@/types";
import { SearchBar } from "@/components/SearchBar";
import { FilterBar } from "@/components/FilterBar";
import { ItemGrid } from "@/components/ItemGrid";
import { Stats } from "@/components/Stats";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Home() {
  const { language, t } = useLanguage();
  
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    category: "all",
    rarity: "all",
    recyclable: "all",
    safeToSell: "all",
  });

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      // Search filter - search in both languages
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
          item.name.toLowerCase().includes(searchLower) ||
          item.nameDE.toLowerCase().includes(searchLower) ||
          item.notes?.toLowerCase().includes(searchLower) ||
          item.notesDE?.toLowerCase().includes(searchLower) ||
          item.usedFor?.some((use) => use.toLowerCase().includes(searchLower)) ||
          item.usedForDE?.some((use) => use.toLowerCase().includes(searchLower));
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

      // Recyclable filter
      if (filters.recyclable !== "all") {
        if (filters.recyclable === "yes" && !item.recyclable) return false;
        if (filters.recyclable === "no" && item.recyclable) return false;
      }

      // Safe to sell filter
      if (filters.safeToSell !== "all") {
        if (filters.safeToSell === "yes" && !item.safeToSell) return false;
        if (filters.safeToSell === "no" && item.safeToSell) return false;
      }

      return true;
    });
  }, [filters]);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-slate-200 to-orange-400 bg-clip-text text-transparent font-[family-name:var(--font-display)]">
          ARC RAIDERS
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          {t(
            "Item database with recycling info, sell prices and crafting tips",
            "Item-Datenbank mit Recycling-Infos, Verkaufspreisen und Crafting-Tipps"
          )}
        </p>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3 justify-center mb-8">
        <button
          onClick={() => setFilters({ ...filters, safeToSell: "yes", recyclable: "all", category: "all", rarity: "all" })}
          className="px-6 py-3 bg-green-600/20 border border-green-500/50 rounded-xl text-green-400
                     hover:bg-green-600/30 hover:border-green-500 transition-all duration-200
                     flex items-center gap-2 font-medium"
        >
          <span>💰</span>
          {t("Safe to sell", "Sicher verkaufbar")}
        </button>
        <button
          onClick={() => setFilters({ ...filters, recyclable: "yes", safeToSell: "all", category: "all", rarity: "all" })}
          className="px-6 py-3 bg-cyan-600/20 border border-cyan-500/50 rounded-xl text-cyan-400
                     hover:bg-cyan-600/30 hover:border-cyan-500 transition-all duration-200
                     flex items-center gap-2 font-medium"
        >
          <span>♻️</span>
          {t("Recyclable", "Recycelbar")}
        </button>
        <button
          onClick={() => setFilters({ ...filters, category: "trinket", safeToSell: "all", recyclable: "all", rarity: "all" })}
          className="px-6 py-3 bg-yellow-600/20 border border-yellow-500/50 rounded-xl text-yellow-400
                     hover:bg-yellow-600/30 hover:border-yellow-500 transition-all duration-200
                     flex items-center gap-2 font-medium"
        >
          <span>💎</span>
          {t("Trinkets", "Schmuckstücke")}
        </button>
        <button
          onClick={() => setFilters({ ...filters, category: "quest", safeToSell: "all", recyclable: "all", rarity: "all" })}
          className="px-6 py-3 bg-purple-600/20 border border-purple-500/50 rounded-xl text-purple-400
                     hover:bg-purple-600/30 hover:border-purple-500 transition-all duration-200
                     flex items-center gap-2 font-medium"
        >
          <span>📜</span>
          {t("Quest Items", "Quest Items")}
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
          💡 <span className="text-green-400">{t("Green marker", "Grüne Markierung")}</span> = {t("Safe to sell", "Sicher zu verkaufen")} |{" "}
          <span className="text-red-400">{t("Red marker", "Rote Markierung")}</span> = {t("Keep for crafting", "Behalten für Crafting")}
        </p>
        <p className="mt-2">
          {t(
            "Data based on Arc Raiders Early Access. May change with updates.",
            "Daten basierend auf Arc Raiders Early Access. Kann sich mit Updates ändern."
          )}
        </p>
      </div>
    </div>
  );
}
