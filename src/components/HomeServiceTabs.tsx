"use client";

import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import { homeServices } from "../lib/content";
import { useSite } from "./Providers";
import { ServiceGlyph } from "./ServiceGlyph";
import { ArrowUpRight, Plus } from "./Icons";

export function HomeServiceTabs() {
  const { lang, t } = useSite();
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const next =
      event.key === "ArrowDown"
        ? (index + 1) % homeServices.length
        : (index - 1 + homeServices.length) % homeServices.length;
    setActive(next);
    document.getElementById(`home-tab-${homeServices[next].id}`)?.focus();
  }

  const current = homeServices[active];

  return (
    <div className="tabs-grid">
      <div className="tabs-left">
        <p className="tabs-kicker">
          {t(
            "One team, every screen.",
            "Un solo equipo, todas las pantallas.",
          )}
        </p>
        <div className="tab-list" role="tablist" aria-orientation="vertical" aria-label={t("Services", "Servicios")}>
          {homeServices.map((service, index) => (
            <button
              key={service.id}
              id={`home-tab-${service.id}`}
              type="button"
              role="tab"
              aria-selected={active === index}
              aria-controls="home-service-panel"
              tabIndex={active === index ? 0 : -1}
              className="tab-button"
              onClick={() => setActive(index)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
            >
              <span className="tab-bullet" aria-hidden="true" />
              {lang === "en" ? service.label.en : service.label.es}
            </button>
          ))}
        </div>

        <div className="service-accordion">
          {homeServices.map((service, index) => {
            const expanded = open === index;
            return (
              <div className="accordion-item" key={service.id}>
                <button
                  type="button"
                  className="accordion-trigger"
                  aria-expanded={expanded}
                  aria-controls={`accordion-${service.id}`}
                  onClick={() => setOpen(expanded ? null : index)}
                >
                  <span>{lang === "en" ? service.label.en : service.label.es}</span>
                  <Plus size={24} />
                </button>
                {expanded ? (
                  <div className="accordion-content" id={`accordion-${service.id}`}>
                    <ServiceGlyph kind={service.glyph} />
                    <p>{lang === "en" ? service.lead.en : service.lead.es}</p>
                    <p>{lang === "en" ? service.body.en : service.body.es}</p>
                    <Link href={service.href ?? `/services#${service.id}`} className="text-link">
                      {t(`Explore ${service.label.en}`, `Ver ${service.label.es}`)}
                      <ArrowUpRight size={18} />
                    </Link>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      <div className="tabs-right">
        <div
          className="service-panel"
          id="home-service-panel"
          role="tabpanel"
          aria-labelledby={`home-tab-${current.id}`}
        >
          <ServiceGlyph kind={current.glyph} />
          <p className="service-panel-lead">{lang === "en" ? current.lead.en : current.lead.es}</p>
          <p className="service-panel-body">{lang === "en" ? current.body.en : current.body.es}</p>
          <Link href={current.href ?? `/services#${current.id}`} className="text-link">
            {t(`Explore ${current.label.en}`, `Ver ${current.label.es}`)}
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
