import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { siteConfig, withBasePath } from "@/config/siteConfig";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://academiafloresayacucho.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: siteUrl,
  },
  title: `${siteConfig.brand.name} · ${siteConfig.brand.cycleName} | Ayacucho`,
  description:
    "Inscríbete al Ciclo Verano 2027 en Academia Preuniversitaria Flores (Ayacucho). Programas Preuniversitario UNSCH, Escolar Preuniversitario y COAR. Autorizada por la DREA R.D.R. N.° 373-2025. Donde tu talento florece.",
  keywords: [
    "Academia Preuniversitaria Flores",
    "Academia Ayacucho",
    "Ciclo Verano 2027 Ayacucho",
    "Preparación UNSCH",
    "Academia Escolar Ayacucho",
    "Preparación COAR Ayacucho",
    "San Juan Bautista Ayacucho",
  ],
  authors: [{ name: siteConfig.brand.name }],
  manifest: withBasePath("/manifest.json"),
  icons: {
    icon: withBasePath("/img/logo-flores.png"),
    apple: withBasePath("/img/icon-192.png"),
  },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: `${siteUrl}/`,
    siteName: siteConfig.brand.name,
    title: `${siteConfig.brand.name} · ${siteConfig.brand.cycleName}`,
    description:
      "Resultados del Examen de Becas e inscripciones abiertas Ciclo Verano 2027 en Ayacucho. Preuniversitario, Escolar y COAR. Alianza Flores & Pluz.",
    images: [
      {
        url: `${siteUrl}${withBasePath("/img/og-portada.jpg")}`,
        secureUrl: `${siteUrl}${withBasePath("/img/og-portada.jpg")}`,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Academia Preuniversitaria Flores · Resultados Examen de Becas y Ciclo Verano 2027 Ayacucho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brand.name} · ${siteConfig.brand.cycleName}`,
    description:
      "Resultados Examen de Becas e inscripciones Ciclo Verano 2027 en Ayacucho · Preuniversitario, Escolar y COAR.",
    images: [`${siteUrl}${withBasePath("/img/og-portada.jpg")}`],
  },
  other: {
    "og:image:secure_url": `${siteUrl}${withBasePath("/img/og-portada.jpg")}`,
    thumbnail: `${siteUrl}${withBasePath("/img/og-portada.jpg")}`,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#612132" },
    { media: "(prefers-color-scheme: dark)", color: "#3D1220" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const ga4Id = process.env.NEXT_PUBLIC_GA4_ID;
  const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    name: siteConfig.brand.name,
    slogan: siteConfig.brand.slogan,
    url: siteUrl,
    logo: `${siteUrl}${siteConfig.brand.logo}`,
    image: `${siteUrl}/img/og-portada.jpg`,
    telephone: `+${siteConfig.contact.whatsappPrimary}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jr. Mariano Bellido N.° 119, San Juan Bautista",
      addressLocality: "Ayacucho",
      addressRegion: "Ayacucho",
      addressCountry: "PE",
    },
    areaServed: "Ayacucho, Perú",
    department: siteConfig.sedes.map((s) => ({
      "@type": "Place",
      name: s.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: s.reference,
        addressLocality: "Ayacucho",
        addressCountry: "PE",
      },
    })),
  };

  return (
    <html lang="es-PE" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;800&family=Oswald:wght@600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans overflow-x-hidden">
        {children}

        {/* Google Analytics 4 (se activa automáticamente al definir NEXT_PUBLIC_GA4_ID) */}
        {ga4Id && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${ga4Id}');`}
            </Script>
          </>
        )}

        {/* Meta Pixel (se activa automáticamente al definir NEXT_PUBLIC_META_PIXEL_ID) */}
        {metaPixelId && (
          <Script id="meta-pixel-init" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js'); fbq('init', '${metaPixelId}'); fbq('track', 'PageView');`}
          </Script>
        )}
      </body>
    </html>
  );
}
