"use client";

import Link from "next/link";
import { useSite } from "./Providers";
import { GiantWordmark } from "./Logo";
import { ArrowUpRight } from "./Icons";

const FOOTER_NAV = [
  { href: "/case-studies", en: "Case studies", es: "Casos" },
  { href: "/services", en: "Services", es: "Servicios" },
  { href: "/contact", en: "Contact us", es: "Contacto" },
];

export function Footer() {
  const { t } = useSite();

  return (
    <>
      <div className="footer-logo shell">
        <GiantWordmark caption />
      </div>
      <footer className="site-footer">
        <div className="shell footer-top">
          <div className="footer-signup">
            <Link href="/contact" className="footer-primary-link">
              <span>{t("Start a project", "Empieza un proyecto")}</span>
              <ArrowUpRight size={28} />
            </Link>
            <a href="mailto:hello@creative.business" className="footer-email">
              hello@creative.business
            </a>
            <p className="footer-place">
              {t("California, United States. Working with businesses across the country.", "California, Estados Unidos. Trabajamos con negocios en todo el país.")}
            </p>
          </div>
          <nav className="footer-nav" aria-label={t("Footer", "Pie de página")}>
            {FOOTER_NAV.map((item) => (
              <Link key={item.href} href={item.href}>
                <span>{t(item.en, item.es)}</span>
                <ArrowUpRight size={22} className="footer-nav-arrow" />
              </Link>
            ))}
            <a href="mailto:careers@creative.business">
              <span>{t("Careers", "Empleo")}</span>
              <ArrowUpRight size={22} className="footer-nav-arrow" />
            </a>
          </nav>
        </div>
        <div className="shell footer-bottom">
          <p>
            © 2026 Creative. {t("Creative is a creative agency.", "Creative es una agencia creativa.")}
          </p>
          <ul className="footer-legal">
            <li>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <Link href="/privacy">{t("Privacy", "Privacidad")}</Link>
            </li>
            <li>
              <Link href="/terms">{t("Terms", "Términos")}</Link>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}
