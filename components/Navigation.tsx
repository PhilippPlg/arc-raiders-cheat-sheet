"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";

export function Navigation() {
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();

  const links = [
    { href: "/", label: { en: "Items", de: "Items" }, icon: "📦" },
    { href: "/recipes", label: { en: "Recipes", de: "Rezepte" }, icon: "🔧" },
  ];

  return (
    <nav className="bg-slate-900/80 backdrop-blur-md border-b border-slate-700/50 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center
                          shadow-lg shadow-orange-500/20 group-hover:shadow-orange-500/40 transition-shadow">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-slate-100 leading-tight">ARC RAIDERS</span>
              <span className="text-xs text-cyan-400 tracking-widest uppercase">Cheat Sheet</span>
            </div>
          </Link>

          {/* Navigation Links + Language Toggle */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all duration-200
                    ${
                      pathname === link.href
                        ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                    }`}
                >
                  <span>{link.icon}</span>
                  <span className="font-medium hidden sm:inline">{language === "de" ? link.label.de : link.label.en}</span>
                </Link>
              ))}
            </div>

            {/* Language Toggle */}
            <div className="flex items-center bg-slate-800/50 rounded-lg border border-slate-700/50 p-1">
              <button
                onClick={() => setLanguage("de")}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-1.5
                  ${language === "de" 
                    ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30" 
                    : "text-slate-400 hover:text-slate-200"}`}
              >
                🇩🇪 DE
              </button>
              <button
                onClick={() => setLanguage("en")}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-1.5
                  ${language === "en" 
                    ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30" 
                    : "text-slate-400 hover:text-slate-200"}`}
              >
                🇬🇧 EN
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
