export type Bilingual = { en: string; es: string };

export type GlyphKind = "brand" | "ux" | "graphic" | "video" | "motion" | "social";

export type Service = {
  id: string;
  href?: string;
  label: Bilingual;
  glyph: GlyphKind;
  lead: Bilingual;
  body: Bilingual;
};

export const homeServices: Service[] = [
  {
    id: "social",
    href: "/services#social-content",
    label: { en: "Social Media", es: "Redes Sociales" },
    glyph: "social",
    lead: {
      en: "Posts, carousels, stories and visual pieces designed to connect and give your brand a constant presence.",
      es: "Posts, carruseles, historias y piezas visuales diseñadas para conectar y dar presencia constante a tu marca.",
    },
    body: {
      en: "A monthly calendar planned around your business: what to publish, in which format and when, so your channels never go quiet.",
      es: "Un calendario mensual planificado según tu negocio: qué publicar, en qué formato y cuándo, para que tus canales nunca se queden quietos.",
    },
  },
  {
    id: "branding",
    href: "/services#graphic-design",
    label: { en: "Branding & Logos", es: "Branding & Logos" },
    glyph: "brand",
    lead: {
      en: "Logos, palettes, typefaces and graphic systems so your business looks solid and memorable.",
      es: "Logotipos, paletas, tipografías y línea gráfica para que tu negocio se vea sólido y memorable.",
    },
    body: {
      en: "We build the identity once, correctly: a logo that works small and large, a palette and type system your team can apply without guesswork.",
      es: "Construimos la identidad una vez, bien: un logo que funciona en pequeño y en grande, una paleta y un sistema tipográfico que tu equipo puede aplicar sin adivinar.",
    },
  },
  {
    id: "web",
    href: "/services#ux-ui",
    label: { en: "Web Design", es: "Diseño Web" },
    glyph: "ux",
    lead: {
      en: "Modern, fast, responsive websites focused on turning visitors into customers.",
      es: "Sitios web modernos, rápidos, responsivos y enfocados en convertir visitantes en clientes.",
    },
    body: {
      en: "Structure, copy and design built around what your customers need to know, with the site ready to publish and easy to keep updated.",
      es: "Estructura, texto y diseño construidos alrededor de lo que tus clientes necesitan saber, con el sitio listo para publicar y fácil de mantener.",
    },
  },
  {
    id: "video",
    href: "/services#video-production",
    label: { en: "Video", es: "Video" },
    glyph: "video",
    lead: {
      en: "Reels, promotional videos and dynamic edits made to grab attention in seconds.",
      es: "Reels, videos promocionales y ediciones dinámicas pensadas para captar atención en segundos.",
    },
    body: {
      en: "One shoot, many pieces: vertical cuts, captions and the versions each platform asks for.",
      es: "Una grabación, muchas piezas: cortes verticales, subtítulos y las versiones que pide cada plataforma.",
    },
  },
];

export type ServiceGroup = {
  id: "marketing" | "creative";
  label: Bilingual;
  items: {
    id: string;
    title: Bilingual;
    lead: Bilingual;
    body: Bilingual;
    glyph: GlyphKind;
  }[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "marketing",
    label: { en: "Content", es: "Contenido" },
    items: [
      {
        id: "social-content",
        title: { en: "Social media content", es: "Contenido para redes sociales" },
        glyph: "social",
        lead: {
          en: "Posts, carousels, stories and visual pieces designed to connect and give your brand a constant presence.",
          es: "Posts, carruseles, historias y piezas visuales diseñadas para conectar y dar presencia constante a tu marca.",
        },
        body: {
          en: "We plan the month, design every format and keep a steady rhythm so your channels look active, consistent and on brand.",
          es: "Planificamos el mes, diseñamos cada formato y mantenemos un ritmo constante para que tus canales se vean activos, consistentes y alineados con tu marca.",
        },
      },
      {
        id: "video-production",
        title: { en: "Video production", es: "Producción de video" },
        glyph: "video",
        lead: {
          en: "Reels, promotional videos and dynamic edits made to grab attention in seconds.",
          es: "Reels, videos promocionales y ediciones dinámicas pensadas para captar atención en segundos.",
        },
        body: {
          en: "Concept, shooting and editing with vertical cuts, captions and a set of versions ready for each platform.",
          es: "Concepto, grabación y edición con cortes verticales, subtítulos y un set de versiones listas para cada plataforma.",
        },
      },
    ],
  },
  {
    id: "creative",
    label: { en: "Brand & web", es: "Marca y web" },
    items: [
      {
        id: "graphic-design",
        title: { en: "Brand identity & logo design", es: "Identidad de marca y diseño de logos" },
        glyph: "brand",
        lead: {
          en: "Logos, palettes, typefaces and graphic systems so your business looks solid and memorable.",
          es: "Logotipos, paletas, tipografías y línea gráfica para que tu negocio se vea sólido y memorable.",
        },
        body: {
          en: "A complete identity — logo, colour, type and applications — delivered with a short guide so every piece looks like the same business.",
          es: "Una identidad completa —logo, color, tipografía y aplicaciones— entregada con una guía breve para que cada pieza se vea de la misma marca.",
        },
      },
      {
        id: "ux-ui",
        title: { en: "Web design & development", es: "Diseño y desarrollo web" },
        glyph: "ux",
        lead: {
          en: "Modern, fast, responsive websites focused on turning visitors into customers.",
          es: "Sitios web modernos, rápidos, responsivos y enfocados en convertir visitantes en clientes.",
        },
        body: {
          en: "Sitemap, copy structure, design and development, with a site that is ready to publish and simple to update.",
          es: "Mapa de sitio, estructura de textos, diseño y desarrollo, con un sitio listo para publicar y simple de actualizar.",
        },
      },
    ],
  },
];

export type CaseStudy = {
  slug: string;
  filter: "brand" | "digital" | "video";
  name: string;
  sector: Bilingual;
  services: Bilingual;
  metric: string;
  metricLabel: Bilingual;
  blurb: Bilingual;
  art: "haven" | "lumen" | "pixelforge";
  detail: {
    about: Bilingual;
    metricBig: string;
    metricUnit: string;
    stats: { value: string; label: Bilingual }[];
    goal: Bilingual;
    strategy: Bilingual;
    result: Bilingual;
  };
};

export const cases: CaseStudy[] = [
  {
    slug: "apex-home-services",
    filter: "brand",
    name: "Apex Home Services",
    sector: { en: "Home services", es: "Servicios para el hogar" },
    services: { en: "Branding, social and web", es: "Branding, redes y web" },
    metric: "+140%",
    metricLabel: { en: "web inquiries", es: "consultas web" },
    blurb: {
      en: "We redesigned their visual identity, created their social media pieces and launched a website focused on capturing local quote requests.",
      es: "Rediseñamos su identidad visual, creamos sus piezas para redes sociales y lanzamos un sitio web enfocado en captar cotizaciones locales.",
    },
    art: "haven",
    detail: {
      about: {
        en: "Apex Home Services is a family-run home repair and installation company serving homeowners across Southern California. They had steady word-of-mouth work and almost no digital presence to show for it.",
        es: "Apex Home Services es una empresa familiar de reparación e instalación para el hogar que atiende a propietarios en el sur de California. Tenía trabajo constante por recomendación y casi ninguna presencia digital que lo reflejara.",
      },
      metricBig: "+140%",
      metricUnit: "web inquiries",
      stats: [
        { value: "+68%", label: { en: "quote requests", es: "solicitudes de cotización" } },
        { value: "2.4×", label: { en: "social reach", es: "alcance en redes" } },
      ],
      goal: {
        en: "Stop depending on referrals alone and give the business a brand and a website that could compete with larger regional companies.",
        es: "Dejar de depender solo de las recomendaciones y darle al negocio una marca y una web capaces de competir con empresas regionales más grandes.",
      },
      strategy: {
        en: "We rebuilt the identity around a clear, trustworthy mark and a palette that reads well on a van, a shirt and a phone screen. The social pieces focused on finished jobs and before-and-after work, and the new site put the quote form and the phone number one tap away on every page.",
        es: "Reconstruimos la identidad alrededor de un símbolo claro y confiable y una paleta que se ve bien en una camioneta, una camiseta y la pantalla del teléfono. Las piezas para redes se centraron en trabajos terminados y antes y después, y la nueva web dejó el formulario de cotización y el teléfono a un toque en cada página.",
      },
      result: {
        en: "Web inquiries rose 140% in the first four months after launch. Quote requests grew 68% and the social pieces more than doubled the brand's organic reach.",
        es: "Las consultas web subieron un 140% en los primeros cuatro meses tras el lanzamiento. Las solicitudes de cotización crecieron un 68% y las piezas para redes más que duplicaron el alcance orgánico de la marca.",
      },
    },
  },
  {
    slug: "prime-auto-detailing",
    filter: "video",
    name: "Prime Auto Detailing",
    sector: { en: "Automotive", es: "Automotriz" },
    services: { en: "Logo, social content and video", es: "Logo, contenido social y video" },
    metric: "3.2×",
    metricLabel: { en: "organic reach", es: "alcance orgánico" },
    blurb: {
      en: "We built a modern brand from scratch, paired with a monthly package of posts and short videos that positioned their services.",
      es: "Construimos una marca moderna desde cero acompañada de un paquete mensual de posts y videos cortos que posicionaron sus servicios.",
    },
    art: "lumen",
    detail: {
      about: {
        en: "Prime Auto Detailing is a mobile detailing business that started with one van and a phone. They needed to look established before they had a single storefront.",
        es: "Prime Auto Detailing es un negocio de detailing móvil que empezó con una camioneta y un teléfono. Necesitaba verse establecido antes de tener un solo local.",
      },
      metricBig: "3.2×",
      metricUnit: "organic reach",
      stats: [
        { value: "+120%", label: { en: "direct messages", es: "mensajes directos" } },
        { value: "+64%", label: { en: "bookings from social", es: "reservas desde redes" } },
      ],
      goal: {
        en: "Launch a brand that felt premium and a content rhythm that showed the work, not just the price list.",
        es: "Lanzar una marca que se sintiera premium y un ritmo de contenido que mostrara el trabajo, no solo la lista de precios.",
      },
      strategy: {
        en: "We designed a clean logo and a dark, high-contrast visual line, then built a monthly package of posts, carousels and vertical videos around real details: the foam, the finish, the moment the car is handed back. Every piece was cut for the formats their customers actually watch.",
        es: "Diseñamos un logo limpio y una línea visual oscura de alto contraste, y después armamos un paquete mensual de posts, carruseles y videos verticales alrededor de detalles reales: la espuma, el acabado, el momento en que se entrega el auto. Cada pieza se cortó para los formatos que sus clientes realmente miran.",
      },
      result: {
        en: "Organic reach grew 3.2× in three months. Bookings coming from social rose 64% and the brand now fills its weekly schedule with the monthly content package alone.",
        es: "El alcance orgánico creció 3.2× en tres meses. Las reservas que llegan desde redes subieron un 64% y la marca ya completa su agenda semanal solo con el paquete mensual de contenido.",
      },
    },
  },
  {
    slug: "oakwood-builders",
    filter: "digital",
    name: "Oakwood Builders",
    sector: { en: "Construction", es: "Construcción" },
    services: { en: "Brand, web and content", es: "Marca, web y contenido" },
    metric: "+58%",
    metricLabel: { en: "qualified leads", es: "leads calificados" },
    blurb: {
      en: "A construction company with twenty years of work and no portfolio online. We gave the brand a system and the projects a place to be seen.",
      es: "Una constructora con veinte años de trabajo y ningún portafolio en línea. Le dimos a la marca un sistema y a los proyectos un lugar donde verse.",
    },
    art: "pixelforge",
    detail: {
      about: {
        en: "Oakwood Builders is a residential construction company working with homeowners and small developers across California. Their reputation lived in referrals and print folders.",
        es: "Oakwood Builders es una constructora residencial que trabaja con propietarios y pequeños desarrolladores en California. Su reputación vivía en recomendaciones y carpetas impresas.",
      },
      metricBig: "+58%",
      metricUnit: "qualified leads",
      stats: [
        { value: "2.1×", label: { en: "time on site", es: "tiempo en el sitio" } },
        { value: "+44%", label: { en: "portfolio visits", es: "visitas al portafolio" } },
      ],
      goal: {
        en: "Turn twenty years of finished projects into a credible online presence that could win larger contracts.",
        es: "Convertir veinte años de proyectos terminados en una presencia online creíble, capaz de ganar contratos más grandes.",
      },
      strategy: {
        en: "We organised the brand around structure and craft, photographed and wrote up six flagship projects, and built a site where the portfolio sits before the sales pitch. Each project page ends with a short consultation form.",
        es: "Organizamos la marca alrededor de la estructura y el oficio, fotografiamos y redactamos seis proyectos principales, y construimos un sitio donde el portafolio aparece antes que el discurso de venta. Cada página de proyecto termina con un formulario breve de consulta.",
      },
      result: {
        en: "Qualified leads rose 58% in the first quarter. Visitors now spend more than twice as long on the site, and the portfolio is the first thing every new client mentions.",
        es: "Los leads calificados subieron un 58% en el primer trimestre. Los visitantes pasan ahora más del doble de tiempo en el sitio y el portafolio es lo primero que menciona cada cliente nuevo.",
      },
    },
  },
];

export function caseBySlug(slug: string) {
  return cases.find((item) => item.slug === slug);
}
