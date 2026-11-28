"use client";

import { useSite } from "./Providers";
import { ContactForm } from "./ContactForm";
import { ArrowUpRight } from "./Icons";

export function ContactSection({ id = "contact" }: { id?: string }) {
  const { t } = useSite();

  return (
    <section className="contact-section" id={id} aria-labelledby={`${id}-title`}>
      <div className="shell">
        <p className="kicker on-signal">{t("Start something", "Empecemos algo")}</p>
        <div className="contact-heading-row">
          <h2 id={`${id}-title`} className="section-title contact-title">
            {t("Let’s make something", "Hagamos algo que")}
            <br />
            {t("people notice.", "la gente note.")}
          </h2>
          <p className="contact-intro">
            {t(
              "Tell us what you are building. We will reply within one business day with next steps, a rough timeline and the right person to talk to.",
              "Cuéntanos qué estás construyendo. Respondemos en un día hábil con próximos pasos, un calendario aproximado y la persona indicada para hablar.",
            )}
          </p>
        </div>
        <div className="contact-grid">
          <div className="contact-form-wrap">
            <ContactForm />
          </div>
          <aside className="contact-details" aria-label={t("Contact details", "Datos de contacto")}>
            <dl>
              <div>
                <dt>{t("Office", "Oficina")}</dt>
                <dd>
                  {t(
                    "California, United States. Working with businesses across the country.",
                    "California, Estados Unidos. Trabajamos con negocios en todo el país.",
                  )}
                </dd>
              </div>
              <div>
                <dt>{t("New business", "Nuevos proyectos")}</dt>
                <dd>
                  <a href="mailto:hello@creative.business">hello@creative.business</a>
                </dd>
              </div>
              <div>
                <dt>{t("Phone", "Teléfono")}</dt>
                <dd>
                  <a href="tel:+12135550142">+1 (213) 555-0142</a>
                </dd>
              </div>
              <div>
                <dt>{t("Careers", "Empleo")}</dt>
                <dd>
                  <a href="mailto:careers@creative.business">
                    careers@creative.business
                    <ArrowUpRight size={16} />
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
