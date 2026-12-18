import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Majestic Restaurant | Vettichira, Kerala",
  description: "Majestic Restaurant - Your ultimate destination for delicious food.",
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
        {children}
        <script src="/_astro/ClientRouter.astro_astro_type_script_index_0_lang.CnDxeVtR.js" type="module" async suppressHydrationWarning></script>
        <script src="/_astro/Base.astro_astro_type_script_index_0_lang.Yla32V2D.js" type="module" async suppressHydrationWarning></script>
      </body>
    </html>
  );
}