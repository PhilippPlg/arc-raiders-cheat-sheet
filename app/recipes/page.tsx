"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function RecipesPage() {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-400 via-slate-200 to-cyan-400 bg-clip-text text-transparent font-[family-name:var(--font-display)]">
          {t("RECIPES", "REZEPTE")}
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          {t("Crafting guides and workshop upgrades", "Crafting-Anleitungen und Workshop-Upgrades")}
        </p>
      </div>

      {/* Coming Soon Card */}
      <div className="max-w-2xl mx-auto">
        <div className="bg-slate-800/40 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-8 text-center">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-orange-500/20 to-cyan-500/20 rounded-full flex items-center justify-center border border-orange-500/30">
            <svg
              className="w-10 h-10 text-orange-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
              />
            </svg>
          </div>

          <h2 className="text-2xl font-bold text-slate-100 mb-4">
            {t("Coming soon!", "Kommt bald!")}
          </h2>
          <p className="text-slate-400 mb-6 max-w-md mx-auto">
            {t(
              "The recipes page is still in development. All crafting recipes, workshop upgrades and blueprints will be available here soon.",
              "Die Rezepte-Seite ist noch in Arbeit. Hier werden bald alle Crafting-Rezepte, Workshop-Upgrades und Bauanleitungen verfügbar sein."
            )}
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <div className="px-4 py-2 bg-slate-700/50 rounded-lg text-slate-300 text-sm">
              🔧 {t("Weapon Crafting", "Waffen-Crafting")}
            </div>
            <div className="px-4 py-2 bg-slate-700/50 rounded-lg text-slate-300 text-sm">
              🛡️ {t("Armor", "Rüstungen")}
            </div>
            <div className="px-4 py-2 bg-slate-700/50 rounded-lg text-slate-300 text-sm">
              💊 {t("Medicine", "Medizin")}
            </div>
            <div className="px-4 py-2 bg-slate-700/50 rounded-lg text-slate-300 text-sm">
              🏭 {t("Workshop Upgrades", "Werkstatt-Upgrades")}
            </div>
            <div className="px-4 py-2 bg-slate-700/50 rounded-lg text-slate-300 text-sm">
              ⚡ {t("ARC Technology", "ARC-Technologie")}
            </div>
          </div>

          <div className="mt-8 p-4 bg-cyan-500/10 rounded-xl border border-cyan-500/20">
            <p className="text-cyan-400 text-sm">
              💡 {t(
                "Tip: In the meantime, use the Items page to see which materials you should collect for later crafting!",
                "Tipp: Nutze in der Zwischenzeit die Items-Seite, um zu sehen, welche Materialien du für späteres Crafting sammeln solltest!"
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Placeholder Categories */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div className="bg-slate-800/30 rounded-xl border border-slate-700/30 p-6 opacity-50">
          <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center mb-4">
            <span className="text-2xl">⚔️</span>
          </div>
          <h3 className="text-lg font-semibold text-slate-300 mb-2">{t("Weapons", "Waffen")}</h3>
          <p className="text-slate-500 text-sm">{t("Primary and secondary weapons", "Primär- und Sekundärwaffen")}</p>
          <div className="mt-4 text-xs text-slate-600">{t("Coming soon...", "Bald verfügbar...")}</div>
        </div>

        <div className="bg-slate-800/30 rounded-xl border border-slate-700/30 p-6 opacity-50">
          <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
            <span className="text-2xl">🛡️</span>
          </div>
          <h3 className="text-lg font-semibold text-slate-300 mb-2">{t("Equipment", "Ausrüstung")}</h3>
          <p className="text-slate-500 text-sm">{t("Armor and protective gear", "Rüstungen und Schutzausrüstung")}</p>
          <div className="mt-4 text-xs text-slate-600">{t("Coming soon...", "Bald verfügbar...")}</div>
        </div>

        <div className="bg-slate-800/30 rounded-xl border border-slate-700/30 p-6 opacity-50">
          <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mb-4">
            <span className="text-2xl">💊</span>
          </div>
          <h3 className="text-lg font-semibold text-slate-300 mb-2">{t("Consumables", "Verbrauchsgüter")}</h3>
          <p className="text-slate-500 text-sm">{t("Healing and boosts", "Heilung und Boosts")}</p>
          <div className="mt-4 text-xs text-slate-600">{t("Coming soon...", "Bald verfügbar...")}</div>
        </div>
      </div>
    </div>
  );
}
