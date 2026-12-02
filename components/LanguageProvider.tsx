"use client";

import { createContext, useContext, useMemo, useState } from "react";

export type Language = "ko" | "en";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("ko");

  const setLanguage = (next: Language) => {
    setLanguageState(next);
    document.documentElement.lang = next;
    document.title =
      next === "en"
        ? "ORCA KOREA | Bioenergy & Global Trading"
        : "오르카코리아 | ORCA KOREA Bioenergy & Global Trading";
  };

  const value = useMemo(() => ({ language, setLanguage }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { language, setLanguage } = useLanguage();
  return (
    <div
      className="flex items-center rounded-full border border-slate-200 bg-slate-50 p-1"
      aria-label={language === "en" ? "Select language" : "언어 선택"}
    >
      {(["ko", "en"] as const).map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => setLanguage(item)}
          className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
            language === item ? "bg-navy text-white shadow-sm" : "text-slate-500 hover:text-navy"
          } ${compact ? "px-2.5" : ""}`}
          aria-pressed={language === item}
        >
          {item === "ko" ? "KO" : "EN"}
        </button>
      ))}
    </div>
  );
}
