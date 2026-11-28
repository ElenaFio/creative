"use client";

import { useSite } from "./Providers";
import { Auto, Moon, Sun } from "./Icons";

export function ThemeButton({ withLabel = false }: { withLabel?: boolean }) {
  const { theme, cycleTheme, t } = useSite();
  const label =
    theme === "light" ? t("Light", "Claro") : theme === "dark" ? t("Dark", "Oscuro") : t("Auto", "Auto");
  const Icon = theme === "light" ? Sun : theme === "dark" ? Moon : Auto;

  return (
    <button
      type="button"
      className="theme-button"
      onClick={cycleTheme}
      aria-label={t(
        `Colour theme: ${label}. Switch theme`,
        `Tema de color: ${label}. Cambiar tema`,
      )}
      title={t("Light, dark or system theme", "Tema claro, oscuro o del sistema")}
    >
      <Icon className="theme-button-icon" />
      {withLabel ? <span className="theme-button-label">{label}</span> : null}
    </button>
  );
}

export function LanguageSwitch({ withLabel = false }: { withLabel?: boolean }) {
  const { lang, setLang, t } = useSite();

  return (
    <div className="lang-switch" role="group" aria-label={t("Language", "Idioma")}>
      {withLabel ? <span className="lang-switch-caption">{t("Language", "Idioma")}</span> : null}
      <button
        type="button"
        className={`lang-option${lang === "en" ? " is-active" : ""}`}
        aria-pressed={lang === "en"}
        onClick={() => setLang("en")}
        lang="en"
      >
        EN
      </button>
      <span className="lang-divider" aria-hidden="true">
        /
      </span>
      <button
        type="button"
        className={`lang-option${lang === "es" ? " is-active" : ""}`}
        aria-pressed={lang === "es"}
        onClick={() => setLang("es")}
        lang="es"
      >
        ES
      </button>
    </div>
  );
}

export function SettingsControls({ stacked = false }: { stacked?: boolean }) {
  return (
    <div className={`settings-controls${stacked ? " settings-controls-stacked" : ""}`}>
      <LanguageSwitch withLabel={stacked} />
      <ThemeButton withLabel={stacked} />
    </div>
  );
}
