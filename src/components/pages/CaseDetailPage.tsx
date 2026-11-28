"use client";

import Link from "next/link";
import { useSite } from "../Providers";
import { cases, caseBySlug } from "../../lib/content";
import { CaseMedia } from "../CaseParts";
import { ContactSection } from "../ContactSection";
import { ArrowUpRight } from "../Icons";

export function CaseDetailPage({ slug }: { slug: string }) {
  const { lang, t } = useSite();
  const item = caseBySlug(slug);
  if (!item) return null;
  const index = cases.findIndex((entry) => entry.slug === item.slug);
  const next = cases[(index + 1) % cases.length];
  const sector = lang === "en" ? item.sector.en : item.sector.es;
  const services = lang === "en" ? item.services.en : item.services.es;
  const about = lang === "en" ? item.detail.about.en : item.detail.about.es;

  return (
    <>
      <section className="detail-hero" aria-labelledby="detail-title">
        <div className="shell">
          <Link href="/case-studies" className="text-link detail-back">
            {t("All case studies", "Todos los casos")}
            <ArrowUpRight size={16} />
          </Link>
          <p className="detail-kicker">{t("Case study · 2026", "Caso · 2026")}</p>
          <h1 id="detail-title" className="detail-title">
            {item.name}
            <span className="detail-sector">{sector}</span>
          </h1>
        </div>
      </section>

      <section className="detail-intro-shell" aria-label={t("Case overview", "Resumen del caso")}>
        <div className="shell">
          <div className="detail-intro">
            <CaseMedia
              item={item}
              label={`${item.name} ${sector}`}
              className="detail-art"
            />
            <div className="detail-about">
              <div className="detail-about-top">
                <p className="detail-about-label">{t("About", "Sobre el proyecto")}</p>
                <p className="detail-services">
                  {t("Services", "Servicios")}: <span>{services}</span>
                </p>
              </div>
              <p className="detail-about-text">{about}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="detail-numbers" aria-labelledby="numbers-title">
        <div className="shell">
          <h2 id="numbers-title" className="detail-numbers-title">
            {t("The work, in numbers.", "El trabajo, en números.")}
          </h2>
          <div className="detail-big-metric" aria-label={`${item.detail.metricBig} ${item.detail.metricUnit}`}>
            <span className="detail-big-metric-value">{item.detail.metricBig}</span>
            <span className="detail-big-metric-unit">{item.detail.metricUnit}</span>
          </div>
          <div className="detail-stats">
            {item.detail.stats.map((stat, statIndex) => (
              <div key={stat.value + statIndex}>
                <p className="detail-stat-label">{lang === "en" ? stat.label.en : stat.label.es}</p>
                <p className="detail-stat-value">{stat.value}</p>
                <div className="detail-stat-bar">
                  <span style={{ width: statIndex === 0 ? "68%" : "46%" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="detail-story" aria-label={t("The story", "La historia")}>
        <div className="shell">
          {[
            { title: t("The Goal", "El objetivo"), text: item.detail.goal },
            { title: t("The Strategy", "La estrategia"), text: item.detail.strategy },
            { title: t("The Result", "El resultado"), text: item.detail.result },
          ].map((row) => (
            <div className="detail-story-row" key={row.title}>
              <h2 className="detail-story-title">{row.title}</h2>
              <p className="detail-story-text">{lang === "en" ? row.text.en : row.text.es}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="detail-next" aria-label={t("More case studies", "Más casos")}>
        <div className="shell">
          <div className="detail-next-box">
            <h2 className="detail-next-title">{t("Want to see all case studies?", "¿Quieres ver todos los casos?")}</h2>
            <Link href="/case-studies" className="detail-next-link">
              {t("case studies?", "casos?")}
            </Link>
            <p className="detail-next-bottom">
              {t("Next case:", "Siguiente caso:")}
              <Link href={`/case-studies/${next.slug}`}>
                {next.name}
                <ArrowUpRight size={16} />
              </Link>
            </p>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
