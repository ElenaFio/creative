import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "../components/Providers";
import { SkipLink } from "../components/SkipLink";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Creative — A Creative Agency",
    template: "%s — Creative",
  },
  description:
    "Creative is a boutique digital marketing and branding agency in California. Brand identity, social media content, video and websites for businesses across the United States.",
  metadataBase: new URL("https://creative.business"),
  openGraph: {
    title: "Creative — A Creative Agency",
    description:
      "Brand identity, social content, video and web design from California. Creative is a creative agency.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2efe5" },
    { media: "(prefers-color-scheme: dark)", color: "#12100c" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem('creative-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}var l=localStorage.getItem('creative-lang');if(l==='en'||l==='es'){document.documentElement.lang=l;}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SkipLink />
        <Providers>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
