"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useSite } from "./Providers";
import { Logo, GiantWordmark } from "./Logo";
import { LanguageSwitch, SettingsControls, ThemeButton } from "./SettingsControls";
import { ArrowRight, ArrowUpRight, Close } from "./Icons";

const NAV = [
  { href: "/", labelEn: "Home", labelEs: "Inicio" },
  { href: "/case-studies", labelEn: "Case studies", labelEs: "Casos" },
  { href: "/services", labelEn: "Services", labelEs: "Servicios" },
  { href: "/contact", labelEn: "Contact us", labelEs: "Contacto" },
];

export function Header() {
  const { t } = useSite();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1200px)");
    const onChange = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "Tab") {
        const dialog = document.querySelector<HTMLElement>(".mobile-menu");
        if (!dialog) return;
        const focusables = dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className="site-header">
        <div className="shell site-header-inner">
          <Logo />
          <nav className="site-nav" aria-label={t("Primary", "Principal")}>
            <Link href="/case-studies" className={isActive("/case-studies") ? "is-active" : ""}>
              {t("Case studies", "Casos")}
            </Link>
            <Link href="/services" className={isActive("/services") ? "is-active" : ""}>
              {t("Services", "Servicios")}
            </Link>
          </nav>
          <div className="site-header-actions">
            <a className="header-careers" href="mailto:careers@creative.business">
              {t("Careers", "Empleo")}
              <ArrowUpRight size={14} />
            </a>
            <div className="header-settings">
              <LanguageSwitch />
              <ThemeButton />
            </div>
            <Link href="/contact" className="btn btn-small header-cta">
              {t("Book a call", "Agenda una llamada")}
            </Link>
            <div className="mobile-header-tools">
              <ThemeButton />
              <LanguageSwitch />
              <button
                ref={triggerRef}
                type="button"
                className="menu-trigger"
                aria-expanded={open}
                aria-haspopup="dialog"
                onClick={() => setOpen(true)}
              >
                {t("Menu", "Menú")}
              </button>
            </div>
          </div>
        </div>
      </header>

      {open ? (
        <div
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t("Menu", "Menú")}
        >
          <div className="mobile-menu-top shell">
            <span className="mobile-menu-word">{t("Menu", "Menú")}</span>
            <button
              ref={closeRef}
              type="button"
              className="menu-close"
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
            >
              <span>{t("Close", "Cerrar")}</span>
              <Close size={20} />
            </button>
          </div>
          <div className="shell mobile-menu-body">
            <nav className="mobile-nav" aria-label={t("Menu", "Menú")}>
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={isActive(item.href) ? "is-active" : ""}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span>{t(item.labelEn, item.labelEs)}</span>
                  <ArrowRight size={30} />
                </Link>
              ))}
            </nav>
            <div className="mobile-menu-actions">
              <Link href="/contact" className="btn mobile-menu-cta" onClick={() => setOpen(false)}>
                {t("Book a strategy call", "Agenda una llamada de estrategia")}
              </Link>
              <a className="mobile-careers" href="mailto:careers@creative.business">
                {t("Careers at Creative", "Trabaja en Creative")}
                <ArrowUpRight size={16} />
              </a>
              <SettingsControls stacked />
            </div>
            <div className="mobile-menu-logo">
              <GiantWordmark caption={false} />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
