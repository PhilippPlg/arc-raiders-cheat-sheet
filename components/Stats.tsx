"use client";

import { Item, SAFE_TO_SELL_CATEGORIES } from "@/types";
import { useLanguage } from "@/contexts/LanguageContext";

interface StatsProps {
  items: Item[];
  filteredCount: number;
}

export function Stats({ items, filteredCount }: StatsProps) {
  const { t } = useLanguage();
  const totalItems = items.length;
  const safeToSell = items.filter((i) => SAFE_TO_SELL_CATEGORIES.includes(i.category)).length;
  const recyclable = items.filter((i) => i.category === "recyclable").length;
  const arcMaterials = items.filter((i) => i.category === "topside").length;

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
        <div className="text-2xl font-bold text-cyan-400">{filteredCount}</div>
        <div className="text-sm text-slate-400">{t("Displayed", "Angezeigt")}</div>
      </div>
      <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
        <div className="text-2xl font-bold text-slate-300">{totalItems}</div>
        <div className="text-sm text-slate-400">{t("Total", "Gesamt")}</div>
      </div>
      <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
        <div className="text-2xl font-bold text-green-400">{safeToSell}</div>
        <div className="text-sm text-slate-400">{t("Safe to sell", "Sicher verkaufbar")}</div>
      </div>
      <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
        <div className="text-2xl font-bold text-purple-400">{arcMaterials}</div>
        <div className="text-sm text-slate-400">{t("ARC Materials", "ARC-Materialien")}</div>
      </div>
      <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
        <div className="text-2xl font-bold text-cyan-400">{recyclable}</div>
        <div className="text-sm text-slate-400">{t("Recyclable", "Recycelbar")}</div>
      </div>
    </div>
  );
}
