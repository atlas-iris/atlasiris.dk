import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { IntroControl } from "@/components/intro-control";
import { ScrollReveal } from "@/components/scroll-reveal";
import {
  EMAIL_DISPLAY,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";
import "./globals.css";
import "../styles/brochure.scss";

/* Display face: Lora (OFL, variable 400-700, latin subset). It replaced
   Fraunces on 2026-08-26: Fraunces's italic f and k and its roman j carry
   calligraphic hooks that the owner does not want in Danish copy. */
const lora = localFont({
  src: [
    { path: "../fonts/Lora-VF.woff2", weight: "400 700", style: "normal" },
    { path: "../fonts/Lora-Italic-VF.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
});

const inter = localFont({
  src: "../fonts/Inter-VF.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "da_DK",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  themeColor: "#0E2A4E",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo-icon.png`,
  telephone: PHONE_DISPLAY.replace(/ /g, ""),
  email: EMAIL_DISPLAY,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Aarhus",
    addressCountry: "DK",
  },
  areaServed: "Aarhus",
  sameAs: [INSTAGRAM_URL, FACEBOOK_URL],
};

/* Stamped before first paint:
   - .anim: scroll-reveal may hide sections (never without JS)
   - .intro: the cover's opening sequence, first load of a session only and
     never under reduced motion (styles/_motion.scss) */
const bootScript = `
document.documentElement.classList.add('anim');
try {
  if (location.pathname.replace(/\\/$/, '') === '' &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches &&
      !sessionStorage.getItem('ai-intro')) {
    document.documentElement.classList.add('intro');
    sessionStorage.setItem('ai-intro', '1');
  }
} catch (e) {}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="da"
      className={`${lora.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        {children}
        <Footer />
        <ScrollReveal />
        <IntroControl />
        {/* Cookiefri besøgstælling. Sætter ingen cookies og gemmer ingen
            IP-adresser, så siden er stadig uden samtykkebanner. Se /privatliv. */}
        <Analytics />
      </body>
    </html>
  );
}
