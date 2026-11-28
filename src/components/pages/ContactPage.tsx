"use client";

import Link from "next/link";
import { useSite } from "../Providers";
import { ContactForm } from "../ContactForm";
import { ArrowUpRight } from "../Icons";

export function ContactPage() {
  const { t } = useSite();

  return (
    <>
      <section className="contact-hero" aria-labelledby="contact-title">
        <div className="shell">
          <p className="kicker">{t("New business · California, USA", "Nuevos proyectos · California, EE. UU.")}</p>
          <h1 id="contact-title" className="contact-hero-title">
            {t("Get in touch", "Hablemos")}
          </h1>
          <div className="contact-hero-form">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="join" aria-labelledby="join-title">
        <div className="shell join-grid">
          <div>
            <h2 id="join-title" className="join-title">
              {t("It’s time to ", "Es momento de ")}
              <a href="mailto:careers@creative.business">{t("join the team", "unirte al equipo")}</a>!
            </h2>
            <p className="join-copy">
              {t(
                "We are always looking for designers, editors and strategists who care about the details. Send your work and tell us what you want to make.",
                "Siempre buscamos diseñadores, editores y estrategas a quienes les importen los detalles. Envía tu trabajo y cuéntanos qué quieres hacer.",
              )}
            </p>
            <a className="text-link" href="mailto:careers@creative.business">
              {t("careers@creative.business", "careers@creative.business")}
              <ArrowUpRight size={18} />
            </a>
            <div className="join-details">
              <div>
                <p className="join-details-label">{t("Office", "Oficina")}</p>
                <p>
                  {t(
                    "California, United States. Working with businesses across the country.",
                    "California, Estados Unidos. Trabajamos con negocios en todo el país.",
                  )}
                </p>
              </div>
              <div>
                <p className="join-details-label">{t("New business", "Nuevos proyectos")}</p>
                <p>
                  <a href="mailto:hello@creative.business">hello@creative.business</a>
                </p>
              </div>
              <div>
                <p className="join-details-label">{t("Phone", "Teléfono")}</p>
                <p>
                  <a href="tel:+12135550142">+1 (213) 555-0142</a>
                </p>
              </div>
            </div>
          </div>
          <div className="join-art" role="img" aria-label={t("The Creative studio in California", "El estudio de Creative en California")}>
            <span className="join-art-frame" aria-hidden="true" />
            <span className="join-art-note">{t("Creative studio", "Estudio Creative")}</span>
            <span className="join-art-caption">{t("California, United States", "California, Estados Unidos")}</span>
          </div>
        </div>
      </section>
    </>
  );
}
