import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SmoothScroll } from "@/components/SmoothScroll";
import { siteUrl } from "@/lib/data/site";
import { allowIndexing } from "@/lib/indexing";
import { homeDescription, homeTitle, organizationJsonLd, siteName } from "@/lib/seo";
import "./globals.css";

/**
 * Gotham, self-hosted from `public/refs/font/Gotham/`.
 * Weight map: Thin 100 · XLight 200 · Light 300 · Book 400 · Medium 500 · Bold 700 · Black 900.
 * The CSS variable is consumed by `fontFamily.sans` in `tailwind.config.ts`.
 */
const gotham = localFont({
  src: [
    { path: "../../public/refs/font/Gotham/Gotham-Thin.otf", weight: "100", style: "normal" },
    { path: "../../public/refs/font/Gotham/Gotham-XLight.otf", weight: "200", style: "normal" },
    { path: "../../public/refs/font/Gotham/Gotham-Light.otf", weight: "300", style: "normal" },
    { path: "../../public/refs/font/Gotham/Gotham-Book.otf", weight: "400", style: "normal" },
    { path: "../../public/refs/font/Gotham/Gotham-Medium.otf", weight: "500", style: "normal" },
    { path: "../../public/refs/font/Gotham/Gotham-Bold.otf", weight: "700", style: "normal" },
    { path: "../../public/refs/font/Gotham/Gotham-Black.otf", weight: "900", style: "normal" },
  ],
  variable: "--font-gotham",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: homeTitle,
    template: `%s | ${siteName}`,
  },
  description: homeDescription,
  applicationName: siteName,
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    siteName,
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
  },
  robots: allowIndexing()
    ? { index: true, follow: true }
    : {
        index: false,
        follow: false,
        nocache: true,
        googleBot: { index: false, follow: false, noimageindex: true },
      },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#242223" },
    { media: "(prefers-color-scheme: dark)", color: "#242223" },
  ],
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={gotham.variable} suppressHydrationWarning>
      <body className="min-h-screen" suppressHydrationWarning>
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[env(safe-area-inset-top,0px)] bg-text-dark"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd()).replace(/</g, "\\u003c"),
          }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
