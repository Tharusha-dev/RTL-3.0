import type { Metadata, Viewport } from "next";
import { Sprites } from "@/components/Brand";
import "./globals.css";

export const metadata: Metadata = {
  title: "Road to Legacy 3.0",
  description:
    "Road to Legacy 3.0 by the IEEE Student Branch of the University of Sri Jayewardenepura. Bridging industry leaders and first-year IT undergraduates from USJ, UOC and UOM.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#130c26",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Inter Tight for everything, JetBrains Mono for figures, Montserrat only inside the logo wordmark (as in the brand logo). */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400&family=Montserrat:wght@600;700;800&display=swap"
        />
      </head>
      <body>
        <Sprites />
        {children}
      </body>
    </html>
  );
}
