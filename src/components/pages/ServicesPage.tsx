"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSite } from "../Providers";
import { serviceGroups, cases } from "../../lib/content";
import { CaseCard } from "../CaseParts";
import { ContactSection } from "../ContactSection";
import { ArrowUpRight } from "../Icons";

type GroupId = (typeof serviceGroups)[number]["id"];

export function ServicesPage() {
  const { t, lang } = useSite();
  const [group, setGroup] = useState<GroupId>("marketing");
  const activeGroup = serviceGroups.find((item) => item.id === group) ?? serviceGroups[0];

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (!hash) return;
    const owning = serviceGroups.find((item) => item.items.some((service) => service.id === hash));
    if (owning) {
      setGroup(owning.id);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }, 60);
    }
  }, []);

  return (
    <>
      <section className="page-hero page-hero-dark services-hero" aria-labelledby="services-hero-title">
        <div className="shell">
          <div className="page-hero-top">
            <p className="page-hero-meta">{t("Capabilities · Brand to screen", "Capacidades · De la marca a la pantalla")}</p>
            <p className="page-hero-intro">
              {t(
                "Everything a business needs to look professional: brand identity, social content, video and websites — built in one place for clients across the United States.",
                "Todo lo que un negocio necesita para verse profesional: identidad de marca, contenido para redes, video y sitios web, resueltos en un solo lugar para clientes en Estados Unidos.",
              )}
            </p>
          </div>
          <h1 id="services-hero-title" className="mega page-hero-title">
            <span className="tone-signal">{t("Ideas built", "Ideas hechas")}</span>
            <br />
            {t("to perform.", "para funcionar.")}
          </h1>
        </div>
      </section>

      <section className="services-explorer" aria-labelledby="services-title">
        <div className="shell">
          <div className="explorer-title-row">
            <h2 id="services-title" className="listing-title">
              {t("Our Services", "Servicios")}
            </h2>
            <div className="explorer-mode" role="group" aria-label={t("Service family", "Familia de servicios")}>
              {serviceGroups.map((item, index) => (
                <span key={item.id} style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>
                  {index === 1 ? (
                    <span className="mode-arrow" aria-hidden="true">
                      ⇄
                    </span>
                  ) : null}
                  <button
                    type="button"
                    className="mode-button"
                    aria-pressed={group === item.id}
                    onClick={() => setGroup(item.id)}
                  >
                    {lang === "en" ? item.label.en : item.label.es}
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="explorer-subtabs" role="group" aria-label={t("Services in this family", "Servicios de esta familia")}>
            {activeGroup.items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="subtab"
                onClick={(event) => {
                  event.preventDefault();
                  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                  document.getElementById(item.id)?.scrollIntoView({
                    behavior: reduce ? "auto" : "smooth",
                    block: "start",
                  });
                }}
              >
                {lang === "en" ? item.title.en : item.title.es}
              </a>
            ))}
          </div>

          <div className="service-panels">
            {activeGroup.items.map((item) => (
              <article className="service-full-panel" id={item.id} key={item.id}>
                <h3 className="service-full-title">{lang === "en" ? item.title.en : item.title.es}</h3>
                <div className="service-full-grid">
                  <div>
                    <p className="service-full-label">{t("Overview", "Resumen")}</p>
                  </div>
                  <div>
                    <p className="service-full-lead">{lang === "en" ? item.lead.en : item.lead.es}</p>
                    <p className="service-full-body">{lang === "en" ? item.body.en : item.body.es}</p>
                    <Link href="/contact" className="text-link">
                      {t("Start a project", "Empieza un proyecto")}
                      <ArrowUpRight size={18} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services-cases" aria-labelledby="services-cases-title">
        <div className="shell">
          <div className="services-cases-head">
            <h2 id="services-cases-title" className="mega services-cases-title">
              {t("From strategy ", "De la estrategia ")}
              <span className="tone-signal">{t("to execution", "a la ejecución")}</span>
            </h2>
            <Link href="/case-studies" className="text-link">
              {t("See all case studies", "Ver todos los casos")}
              <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="case-grid">
            {cases.slice(0, 2).map((item) => (
              <CaseCard item={item} key={item.slug} />
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
