import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { profile, site, ui } from "@content";
import { ConsentBanner } from "@/components/ConsentBanner";
import { motionInitScript } from "@/lib/motionPauseScript";
import { DEFAULT_THEME, getTheme, themeCss, themeInitScript } from "@/lib/theme/themes";
import "./globals.scss";

// Bundled, not next/font/google: that fails the build when Google returns a font link without a file extension
const inter = localFont({ src: "../assets/fonts/inter.woff2", weight: "300 700", variable: "--font-inter", display: "swap" });
// Brand wordmark font (brand kit: Sora Medium, uppercase, wide tracking)
const sora = localFont({ src: "../assets/fonts/sora.woff2", weight: "500", variable: "--font-sora", display: "swap" });
const interTight = localFont({ src: "../assets/fonts/inter-tight.woff2", weight: "300 600", variable: "--font-inter-tight", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(`https://${site.domain}`),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  // The share image comes from app/opengraph-image.tsx
  openGraph: { title: site.title, description: site.description, url: "/", type: "website", siteName: profile.name, locale: site.locale },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export const viewport: Viewport = { themeColor: getTheme(DEFAULT_THEME).tokens.canvas, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.language} data-theme={DEFAULT_THEME} className={`${inter.variable} ${interTight.variable} ${sora.variable}`} suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss }} />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript + motionInitScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          {ui.skipLink}
        </a>
        {children}
        <ConsentBanner />
      </body>
    </html>
  );
}
