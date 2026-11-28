"use client";

import Link from "next/link";
import { useSite } from "./Providers";
import type { CaseStudy } from "../lib/content";
import { ArrowUpRight } from "./Icons";

export function CaseMedia({ item, label, className = "" }: { item: CaseStudy; label: string; className?: string }) {
  return (
    <div className={`case-media case-media-${item.art} ${className}`.trim()} role="img" aria-label={label}>
      <span className="case-media-grid" aria-hidden="true" />
      <span className="case-media-shape case-media-shape-a" aria-hidden="true" />
      <span className="case-media-shape case-media-shape-b" aria-hidden="true" />
      <span className="case-media-shape case-media-shape-c" aria-hidden="true" />
      <span className="case-media-initial" aria-hidden="true">
        {item.name.slice(0, 1)}
      </span>
    </div>
  );
}

export function CaseRow({ item }: { item: CaseStudy }) {
  const { lang, t } = useSite();
  const meta = `${item.name}, ${lang === "en" ? item.sector.en : item.sector.es}`;

  return (
    <article className="case-row">
      <Link href={`/case-studies/${item.slug}`} className="case-row-media" aria-label={meta}>
        <CaseMedia item={item} label={meta} />
      </Link>
      <div className="case-row-body">
        <div className="case-row-top">
          <p className="case-label">
            {t("Services", "Servicios")}: {lang === "en" ? item.services.en : item.services.es}
          </p>
          <span className="case-row-initial" aria-hidden="true">
            {item.name.slice(0, 1)}
          </span>
        </div>
        <h3 className="case-name">
          {item.name}
          <span className="case-sector">{lang === "en" ? item.sector.en : item.sector.es}</span>
        </h3>
        <p className="case-metric">
          <span className="case-metric-value">{item.metric}</span>
          <span className="case-metric-label">{lang === "en" ? item.metricLabel.en : item.metricLabel.es}</span>
        </p>
        <p className="case-blurb">{lang === "en" ? item.blurb.en : item.blurb.es}</p>
        <Link href={`/case-studies/${item.slug}`} className="text-link">
          {t(`Read the ${item.name} case`, `Ver el caso ${item.name}`)}
          <ArrowUpRight size={20} />
        </Link>
      </div>
    </article>
  );
}

export function CaseCard({ item }: { item: CaseStudy }) {
  const { lang, t } = useSite();
  const sector = lang === "en" ? item.sector.en : item.sector.es;
  const services = lang === "en" ? item.services.en : item.services.es;
  const blurb = lang === "en" ? item.blurb.en : item.blurb.es;
  const metricLabel = lang === "en" ? item.metricLabel.en : item.metricLabel.es;

  return (
    <Link href={`/case-studies/${item.slug}`} className="case-card">
      <div className="case-card-top">
        <p className="case-label">
          {t("Services", "Servicios")}: <span>{services}</span>
        </p>
        <span className="case-card-initial" aria-hidden="true">
          {item.name.slice(0, 1)}
        </span>
      </div>
      <div className="case-card-title">
        <h3 className="case-name">{item.name}</h3>
        <span className="case-sector">{sector}</span>
      </div>
      <p className="case-card-metric">
        <span className="case-card-metric-value">{item.metric}</span>
        <span>{metricLabel}</span>
      </p>
      <p className="case-card-blurb">{blurb}</p>
      <span className="case-card-link">
        {t(`Read the ${item.name} case`, `Ver el caso ${item.name}`)}
        <ArrowUpRight size={18} />
      </span>
    </Link>
  );
}
