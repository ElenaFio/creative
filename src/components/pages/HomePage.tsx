"use client";

import Link from "next/link";
import { useSite } from "../Providers";
import { CaseRow } from "../CaseParts";
import { ContactSection } from "../ContactSection";
import { ArrowRight, ArrowUpRight } from "../Icons";
import { cases } from "../../lib/content";

type TeamMember = {
  name: string;
  image: string;
  fit?: string;
  role: { en: string; es: string };
};

const TEAM: TeamMember[] = [
  {
    name: "Luz Valdez",
    image: "/team/luz-valdez.jpg",
    fit: "luz",
    role: { en: "Creative Strategist & Copywriter", es: "Estratega Creativa y Copywriter" },
  },
  {
    name: "Victoria San Martín",
    image: "/team/victoria-san-martin.jpg",
    role: { en: "Graphic & Brand Designer", es: "Diseñadora Gráfica y de Marca" },
  },
  {
    name: "Elena Jaramillo",
    image: "/team/elena-jaramillo.jpg",
    role: { en: "UI/UX & Graphic Designer", es: "Diseñadora UI/UX y Gráfica" },
  },
  {
    name: "Giancarlo Rantes",
    image: "/team/giancarlo-rantes.jpg",
    fit: "giancarlo",
    role: { en: "Video & Motion Specialist", es: "Especialista en Video y Motion" },
  },
];

const ALLIES = [
  {
    name: "Credit Experts",
    logo: "/allies/credit-experts.png",
    desc: { en: "Personal credit repair and building.", es: "Reparación y construcción de crédito personal." },
  },
  {
    name: "Boost Credit",
    logo: "/allies/boost-credit.png",
    desc: {
      en: "Guidance to boost your credit score.",
      es: "Asesoría para el impulso de tu score crediticio.",
    },
  },
  {
    name: "Tax Research",
    logo: "/allies/tax-research.png",
    desc: {
      en: "Specialists focused on filing your taxes accurately.",
      es: "Especialistas enfocados en declarar tus impuestos correctamente.",
    },
  },
  {
    name: "Debt Solution",
    logo: "/allies/debt-solution.png",
    desc: {
      en: "Solutions to manage debt, lower payments, and save.",
      es: "Soluciones para manejar deudas, reducir pagos y ahorrar.",
    },
  },
  {
    name: "Key Book",
    logo: "/allies/key-book.png",
    desc: { en: "Up-to-date accounting and bookkeeping.", es: "Contabilidad y libros contables al día." },
  },
  {
    name: "Business",
    logo: "/allies/business.png",
    desc: {
      en: "Comprehensive AMG solutions for every financial and business stage.",
      es: "Soluciones integrales de AMG para cada etapa financiera y empresarial.",
    },
  },
];

function MiniGlyph({ kind }: { kind: "graphic" | "ux" | "video" }) {
  return (
    <div className={`mini-glyph mini-glyph-${kind}`} aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}

export function HomePage() {
  const { t } = useSite();

  return (
    <>
      <section className="home-hero" aria-labelledby="home-title">
        <div className="shell">
          <div className="hero-grid">
            <div className="hero-side">
              <div>
                <p className="kicker">{t("Creative studio · California, USA", "Estudio creativo · California, EE. UU.")}</p>
                <p className="hero-side-label">
                  {t(
                    "A boutique digital marketing and branding agency for businesses across the United States.",
                    "Agencia boutique de marketing digital y branding para negocios en todo Estados Unidos.",
                  )}
                </p>
              </div>
              <div className="hero-side-list" aria-hidden="true">
                <span>{t("Brand identity & logos", "Identidad de marca y logos")}</span>
                <span>{t("Social media design", "Diseño para redes sociales")}</span>
                <span>{t("Video production", "Producción de video")}</span>
                <span>{t("Web design & development", "Diseño y desarrollo web")}</span>
              </div>
            </div>
            <div className="hero-copy">
              <h1 id="home-title" className="hero-title">
                {t("Design people can’t scroll past.", "Diseño que nadie puede ignorar.")}
              </h1>
              <p className="hero-intro">
                {t(
                  "We build brands, content, video and websites that make small businesses look like the obvious choice.",
                  "Creamos marcas, contenido, video y sitios web que hacen que los negocios se vean como la opción obvia.",
                )}
              </p>
              <div className="hero-actions">
                <Link href="/contact" className="btn">
                  {t("Start a project", "Empieza un proyecto")}
                </Link>
                <Link href="#portfolio" className="hero-secondary">
                  {t("See the work", "Ver el trabajo")}
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>

          {/* Video: drop the showreel in public/media and swap this art block for a <video> using
              the same .hero-video-frame wrapper (aspect-ratio 16/9 is already handled by CSS). */}
          <figure className="hero-video">
            <div className="hero-video-frame" role="img" aria-label={t("Creative showreel", "Showreel de Creative")}>
              <span className="hero-video-art" aria-hidden="true" />
              <span className="hero-video-badge">{t("Showreel 2026", "Showreel 2026")}</span>
            </div>
          </figure>
        </div>
      </section>

      <section className="section about" aria-labelledby="about-title">
        <div className="shell">
          <p className="kicker rule-top">{t("Who we are", "Quiénes somos")}</p>
          <h2 id="about-title" className="section-title about-heading">
            {t(
              "A small studio with a strategic eye and a close, hands-on way of working.",
              "Un estudio pequeño con mirada estratégica y una forma de trabajar cercana.",
            )}
          </h2>
          <div className="about-grid">
            <p className="solution-lead">
              {t(
                "Creative is a boutique digital marketing and branding agency based in California. We work with businesses across the United States that need to look professional, stay consistent and grow with intent — without the layers of a large agency.",
                "Creative es una agencia boutique de marketing digital y branding con base en California. Trabajamos con negocios en todo Estados Unidos que necesitan verse profesionales, mantener coherencia y crecer con intención, sin las capas de una agencia grande.",
              )}
            </p>
            <div className="about-copy">
              <p>
                {t(
                  "Every project starts with the business, not with a mood board: what you sell, who buys it and what has to change for the phone to ring. From there we design the identity, the content, the video or the website — and we stay close through launch.",
                  "Cada proyecto empieza por el negocio, no por un mood board: qué vendes, quién lo compra y qué tiene que cambiar para que suene el teléfono. Desde ahí diseñamos la identidad, el contenido, el video o la web, y acompañamos hasta el lanzamiento.",
                )}
              </p>
              <p className="kicker about-metrics">
                {t(
                  "85+ projects · 12 sectors · 35+ brands",
                  "85+ proyectos · 12 sectores · 35+ marcas",
                )}
              </p>
            </div>
          </div>

          <div className="team" aria-labelledby="team-title">
            <div className="team-head">
              <h3 id="team-title" className="team-title">
                {t("Meet the Team", "Conoce al equipo")}
              </h3>
              <p className="team-note">
                {t(
                  "Four specialized minds working together to shape every brand, campaign, and website.",
                  "Cuatro perfiles especializados trabajando en equipo para dar forma a cada marca, campaña y sitio web.",
                )}
              </p>
            </div>
            <div className="team-grid">
              {TEAM.map((member) => (
                <article className="team-card" key={member.name}>
                  <div className={`team-photo${member.fit ? ` team-photo-${member.fit}` : ""}`} aria-hidden="true">
                    <img src={member.image} alt="" width={800} height={1067} loading="lazy" />
                  </div>
                  <p className="team-role">{t(member.role.en, member.role.es)}</p>
                  <p className="team-name">{member.name}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="approach" aria-labelledby="approach-title">
        <div className="shell">
          <p className="kicker">{t("Packages", "Paquetes")}</p>
          <h2 id="approach-title" className="section-title approach-heading">
            {t("How can we help you?", "¿Cómo podemos ayudarte?")}
          </h2>
          <div className="approach-grid">
            <Link href="/services#ux-ui" className="approach-card">
              <h3 className="approach-card-title">{t("Marketing All In One", "Marketing All In One")}</h3>
              <p className="approach-card-desc">
                {t(
                  "A complete strategy to grow your business. Includes visual identity, social media design, video and web presence in one integrated package.",
                  "Una estrategia completa para hacer crecer tu negocio. Incluye identidad visual, diseño para redes sociales, video y presencia web en un solo paquete integral.",
                )}
              </p>
              <div className="approach-card-icon">
                <MiniGlyph kind="graphic" />
              </div>
              <ArrowUpRight size={24} className="approach-arrow" />
            </Link>
            <Link href="/services#social-content" className="approach-card">
              <h3 className="approach-card-title">{t("Organic Boost", "Organic Boost")}</h3>
              <p className="approach-card-desc">
                {t(
                  "Boost your brand. Connect with your audience. Strategic visual content, posts and videos designed to keep your channels active and engaging.",
                  "Impulsa tu marca. Conecta con tu audiencia. Contenido visual estratégico, posts y videos diseñados para mantener tus redes activas y atractivas.",
                )}
              </p>
              <div className="approach-card-icon">
                <MiniGlyph kind="video" />
              </div>
              <ArrowUpRight size={24} className="approach-arrow" />
            </Link>
            <Link href="/services#ux-ui" className="approach-card">
              <h3 className="approach-card-title">{t("WEB", "WEB")}</h3>
              <p className="approach-card-desc">
                {t(
                  "A website as unique as your business. Custom design and development, modern, fast and optimised to present your services and capture clients.",
                  "Una web tan única como tu negocio. Diseño y desarrollo web a medida, moderno, rápido y optimizado para presentar tus servicios y captar clientes.",
                )}
              </p>
              <div className="approach-card-icon">
                <MiniGlyph kind="ux" />
              </div>
              <ArrowUpRight size={24} className="approach-arrow" />
            </Link>
          </div>
        </div>
      </section>

      <section className="proof allies" aria-labelledby="allies-title">
        <div className="shell">
          <p className="kicker">{t("Our allies", "Nuestros aliados")}</p>
          <h2 id="allies-title" className="section-title proof-heading">
            {t("The marks behind the work.", "Las marcas detrás del trabajo.")}
          </h2>
          <p className="clients-label">
            {t(
              "Creative is part of AMG, a group of allied brands specialized in finance, credit, tax, debt and accounting.",
              "Creative forma parte de AMG, un grupo de marcas aliadas especializadas en finanzas, crédito, impuestos, deudas y contabilidad.",
            )}
          </p>
          <div className="ally-grid" aria-label={t("Our allies", "Nuestros aliados")}>
            {ALLIES.map((ally) => (
              <article className="ally-card" key={ally.name} tabIndex={0}>
                <div className="ally-logo">
                  <img src={ally.logo} alt="" width={320} height={240} loading="lazy" />
                </div>
                <h3 className="ally-name">{ally.name}</h3>
                <div className="ally-desc">
                  <p>{t(ally.desc.en, ally.desc.es)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section cases-home" id="portfolio" aria-labelledby="cases-title">
        <div className="shell">
          <p className="kicker rule-top">{t("Portfolio", "Portafolio")}</p>
          <h2 id="cases-title" className="mega cases-home-heading">
            {t("MOI client ", "Trabajos de ")}
            <span className="tone-signal">{t("work.", "clientes MOI.")}</span>
          </h2>
          <p className="cases-home-intro">
            {t(
              "Integrated projects: strategy, design, social content, video and web delivered as one package.",
              "Proyectos integrales: estrategia, diseño, contenido para redes, video y web entregados como un solo paquete.",
            )}
          </p>
          <div className="case-rows">
            {cases.map((item) => (
              <CaseRow item={item} key={item.slug} />
            ))}
          </div>
          <Link href="/case-studies" className="text-link cases-home-link">
            {t("All case studies", "Todos los casos")}
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
