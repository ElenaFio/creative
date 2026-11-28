"use client";

import Link from "next/link";
import { useSite } from "../Providers";

export function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const { t } = useSite();
  const title = kind === "privacy" ? t("Privacy Policy", "Política de Privacidad") : t("Terms of Use", "Términos de Uso");

  return (
    <section className="legal">
      <div className="shell legal-inner">
        <h1>{title}</h1>
        <p>
          {t(
            "This is a demonstration website for Creative, a creative agency. It does not collect, store or sell personal data.",
            "Este es un sitio de demostración de Creative, una agencia creativa. No recopila, almacena ni vende datos personales.",
          )}
        </p>
        <h2>{t("What we collect", "Qué recopilamos")}</h2>
        <p>
          {t(
            "The contact form in this demo keeps your message in the page only; it is not sent to a server. If you email us directly, we use your details only to answer your inquiry.",
            "El formulario de contacto de esta demo mantiene tu mensaje solo en la página; no se envía a un servidor. Si nos escribes directamente, usamos tus datos solo para responder a tu consulta.",
          )}
        </p>
        <h2>{t("Your choices", "Tus opciones")}</h2>
        <p>
          {t(
            "You can ask us to delete any message you have sent by emailing hello@creative.business. This site stores only your language and colour-theme preference in your browser.",
            "Puedes pedirnos que borremos cualquier mensaje que hayas enviado escribiendo a hello@creative.business. Este sitio solo guarda tu idioma y tu preferencia de tema en el navegador.",
          )}
        </p>
        <p>
          <Link href="/contact">{t("Back to contact", "Volver al contacto")}</Link>
        </p>
        <p>
          <Link href="/">{t("Back to home", "Volver al inicio")}</Link>
        </p>
      </div>
    </section>
  );
}
