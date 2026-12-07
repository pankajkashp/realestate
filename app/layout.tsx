import type { Metadata, Viewport } from "next";
import { display, sans, mono } from "@/lib/fonts";
import { site } from "@/lib/site";
import { SmoothScroll } from "@/components/SmoothScroll";
import { tokens } from "@/lib/tokens";
import "./globals.css";

export const metadata: Metadata = {
  title: `${site.brand} · ${site.fullName} · Residences in ${site.locality} (Demo)`,
  description: site.description,
  robots: { index: false, follow: false },
  openGraph: { title: `${site.brand} · ${site.fullName}`, description: site.description, type: "website" },
};

export const viewport: Viewport = {
  themeColor: tokens.color.sand,
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable} antialiased`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
