"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type Lang = "en" | "es";
type ThemeChoice = "light" | "dark" | "system";

type SiteContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (en: string, es: string) => string;
  theme: ThemeChoice;
  cycleTheme: () => void;
};

const SiteContext = createContext<SiteContextValue | null>(null);

const THEME_ORDER: ThemeChoice[] = ["light", "dark", "system"];
const THEME_KEY = "creative-theme";
const LANG_KEY = "creative-lang";

function applyTheme(theme: ThemeChoice) {
  const root = document.documentElement;
  if (theme === "system") {
    root.removeAttribute("data-theme");
  } else {
    root.setAttribute("data-theme", theme);
  }
  try {
    if (theme === "system") localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* storage can be unavailable in private contexts */
  }
}

export function Providers({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [theme, setTheme] = useState<ThemeChoice>("system");

  useEffect(() => {
    let storedTheme: string | null = null;
    let storedLang: string | null = null;
    try {
      storedTheme = localStorage.getItem(THEME_KEY);
      storedLang = localStorage.getItem(LANG_KEY);
    } catch {
      /* ignore */
    }
    if (storedTheme === "light" || storedTheme === "dark") {
      setTheme(storedTheme);
      document.documentElement.setAttribute("data-theme", storedTheme);
    }
    const nextLang: Lang = storedLang === "es" ? "es" : "en";
    setLangState(nextLang);
    document.documentElement.lang = nextLang;
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "en" ? "es" : "en");
  }, [lang, setLang]);

  const cycleTheme = useCallback(() => {
    setTheme((current) => {
      const next = THEME_ORDER[(THEME_ORDER.indexOf(current) + 1) % THEME_ORDER.length];
      applyTheme(next);
      return next;
    });
  }, []);

  const t = useCallback((en: string, es: string) => (lang === "en" ? en : es), [lang]);

  const value = useMemo(
    () => ({ lang, setLang, toggleLang, t, theme, cycleTheme }),
    [lang, setLang, toggleLang, t, theme, cycleTheme],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const value = useContext(SiteContext);
  if (!value) throw new Error("useSite must be used inside Providers");
  return value;
}
