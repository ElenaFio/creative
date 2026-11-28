"use client";

import { useId, useState, type FormEvent } from "react";
import { useSite } from "./Providers";
import { ArrowUpRight } from "./Icons";

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const { t } = useSite();
  const id = useId();
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const sender = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Project inquiry${sender ? ` from ${sender}` : ""}`);
    const body = encodeURIComponent(
      `${message}\n\n— ${sender}${email ? `\n${email}` : ""}`,
    );
    setSent(true);
    window.location.href = `mailto:hello@creative.business?subject=${subject}&body=${body}`;
  }

  return (
    <form
      className={`contact-form${compact ? " contact-form-compact" : ""}`}
      action="mailto:hello@creative.business"
      method="post"
      encType="text/plain"
      onSubmit={onSubmit}
      noValidate
    >
      <div className="form-row">
        <div className="form-field">
          <label className="sr-only" htmlFor={`${id}-name`}>
            {t("Your name", "Tu nombre")}
          </label>
          <input
            id={`${id}-name`}
            name="name"
            type="text"
            autoComplete="name"
            placeholder={t("Your name", "Tu nombre")}
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>
        <div className="form-field">
          <label className="sr-only" htmlFor={`${id}-email`}>
            {t("Work email", "Email de trabajo")}
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder={t("Work email", "Email de trabajo")}
            required
          />
        </div>
      </div>
      <div className="form-field form-field-wide">
        <label className="sr-only" htmlFor={`${id}-message`}>
          {t("How can we help?", "¿Cómo podemos ayudarte?")}
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          placeholder={t("Tell us about the project", "Cuéntanos sobre el proyecto")}
          required
        />
      </div>
      <div className="form-honeypot" aria-hidden="true">
        <label htmlFor={`${id}-company`}>{t("Company website", "Sitio web de la empresa")}</label>
        <input id={`${id}-company`} name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" className="btn form-submit">
        {sent ? t("Message ready", "Mensaje listo") : t("Get in touch", "Hablemos")}
        <ArrowUpRight size={22} />
      </button>
      <p className="form-consent">
        {t(
          'By clicking "Get in touch" you agree that Creative, a creative agency, may contact you about your inquiry. See our ',
          'Al hacer clic en "Hablemos" aceptas que Creative, una agencia creativa, te contacte sobre tu consulta. Consulta nuestra ',
        )}
        <a href="/privacy">{t("Privacy Policy", "Política de Privacidad")}</a>.
      </p>
      <p className="form-status" role="status" aria-live="polite">
        {sent
          ? t(
              `Thanks${name ? `, ${name}` : ""}. Your message is ready — send it to hello@creative.business and we'll reply within one business day.`,
              `Gracias${name ? `, ${name}` : ""}. Tu mensaje está listo: envíalo a hello@creative.business y respondemos en un día hábil.`,
            )
          : ""}
      </p>
    </form>
  );
}
