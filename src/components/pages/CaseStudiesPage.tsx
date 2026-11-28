"use client";

import { useState } from "react";
import { useSite } from "../Providers";
import { cases } from "../../lib/content";
import { CaseCard } from "../CaseParts";
import { ContactSection } from "../ContactSection";

const FILTERS = [
  { id: "all", en: "All", es: "Todos" },
  { id: "brand", en: "Brand", es: "Marca" },
  { id: "digital", en: "Digital", es: "Digital" },
  { id: "video", en: "Video", es: "Video" },
] as const;

type Filter = (typeof FILTERS)[number]["id"];

export function CaseStudiesPage() {
  const { t } = useSite();
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? cases : cases.filter((item) => item.filter === filter);

  return (
    <>
      <section className="page-hero page-hero-dark" aria-labelledby="case-hero-title">
        <div className="shell">
          <div className="page-hero-top">
            <p className="page-hero-meta">{t("Selected work · 2022—2026", "Trabajo seleccionado · 2022—2026")}</p>
            <p className="page-hero-intro">
              {t(
                "Discover how our expertise has helped clients earn attention, launch new products and grow across the United States.",
                "Descubre cómo nuestra experiencia ha ayudado a clientes a ganar atención, lanzar productos y crecer en todo Estados Unidos.",
              )}
            </p>
          </div>
          <h1 id="case-hero-title" className="mega page-hero-title">
            {t("We build brands", "Creamos marcas")}
            <br />
            <span className="tone-signal">{t("people remember.", "que la gente recuerda.")}</span>
          </h1>
        </div>
      </section>

      <section className="listing" aria-labelledby="listing-title">
        <div className="shell">
          <h2 id="listing-title" className="listing-title">
            {t("Case studies", "Casos")}
          </h2>
          <div className="filter-tabs" role="group" aria-label={t("Filter case studies", "Filtrar casos")}>
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="filter-tab"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {t(item.en, item.es)}
              </button>
            ))}
          </div>
          <div className="case-grid" aria-live="polite">
            {visible.map((item) => (
              <CaseCard item={item} key={item.slug} />
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
