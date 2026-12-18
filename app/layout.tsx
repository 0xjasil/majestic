import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Majestic Restaurant | Vettichira, Kerala",
  description:
    "Majestic Restaurant in Vettichira, Kurumbathur, Keralam 676552. Authentic Arabic and Kerala cuisine, open daily 11 AM to 12:30 AM. Call 099467 15715.",
  keywords: [
    "Majestic Restaurant",
    "Vettichira restaurant",
    "Kerala cuisine",
    "Arabic food Kerala",
    "Mandhi",
    "Biriyani",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Majestic Restaurant | Vettichira, Kerala",
    description:
      "Majestic Restaurant in Vettichira, Kurumbathur, Keralam 676552. Authentic Arabic and Kerala cuisine, open daily 11 AM to 12:30 AM.",
    url: "/",
    siteName: "Majestic Restaurant",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/Majestic Crown Gold Emblem.png",
        width: 512,
        height: 512,
        alt: "Majestic Restaurant logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Majestic Restaurant | Vettichira, Kerala",
    description:
      "Majestic Restaurant in Vettichira, Kurumbathur, Keralam 676552. Authentic Arabic and Kerala cuisine, open daily 11 AM to 12:30 AM.",
    images: ["/Majestic Crown Gold Emblem.png"],
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="js no-intro" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#140600" />
        <link rel="stylesheet" href="/_astro/Base.CzLYMnPL.css" />
        <link rel="stylesheet" href="/_astro/index.BiuBtG9W.css" />
        <link rel="preload" href="/fonts/Bartender-BoldSerif.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/Bartender-SemiCondensedSerif.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/Bartender-SemiCondensedSans.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/Bartender-SemiCondensedSerifPressed.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/montserrat-v14-400.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/montserrat-v14-700.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
      </head>
      <body data-fade-images="" data-intro="done" data-reveals="" className="no-intro" suppressHydrationWarning>
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              name: "Majestic Restaurant",
              image: "/Majestic Crown Gold Emblem.png",
              telephone: "+91 99467 15715",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Kurumbathur",
                addressLocality: "Vettichira",
                addressRegion: "Kerala",
                postalCode: "676552",
                addressCountry: "IN",
              },
              openingHours: "Mo-Su 11:00-00:30",
              servesCuisine: ["Arabic", "Kerala"],
            }),
          }}
        />
        {children}
        <script src="/_astro/ClientRouter.astro_astro_type_script_index_0_lang.CnDxeVtR.js" type="module" async suppressHydrationWarning></script>
        <script src="/_astro/Base.astro_astro_type_script_index_0_lang.Yla32V2D.js" type="module" async suppressHydrationWarning></script>
      </body>
    </html>
  );
}