import type { Metadata } from "next";
import "@fontsource/patrick-hand";
import "@fontsource-variable/nunito";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.name,
    description: site.description,
    images: [{ url: "/images/rp-logo-classic.jpg", width: 510, height: 400, alt: "Rod's Pawz paw-print logo" }],
  },
  icons: { icon: "/images/rp-paw.png", apple: "/images/rp-paw.png" },
};

// Structured data so search engines and AI assistants understand who Rod's Pawz is.
const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/images/rp-logo-classic.jpg`,
  description: site.description,
  foundingDate: String(site.founded),
  foundingLocation: { "@type": "Place", name: "Newmarket, New Hampshire, USA" },
  slogan: site.signoff,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
