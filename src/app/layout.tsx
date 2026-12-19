import type { Metadata } from "next";
import "./globals.css";
import { fontSans, fontMono } from "@/lib/fonts";
import { LenisProvider } from "@/components/layout/LenisProvider";
import { SpotifyShell } from "@/components/layout/SpotifyShell";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { cn } from "@/lib/utils";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  icons: {
    icon: "/logo.png",
  },
  title: "Justin Kim — Portfolio",
  description:
    "Engineer building LLM agents and full-stack tools alongside the people who use them. MSCS student at UT Austin, UW-Madison CS / DS grad.",
  keywords: ["software engineer", "machine learning", "portfolio", "React", "TypeScript"],
  authors: [{ name: "Justin Kim" }],
  openGraph: {
    title: "Justin Kim — Portfolio",
    description:
      "Engineer building LLM agents and full-stack tools alongside the people who use them. MSCS student at UT Austin, UW-Madison CS / DS grad.",
    type: "website",
    url: "https://justinkim.vercel.app",
    images: [
      {
        url: "https://justinkim.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "Justin Kim — Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Justin Kim — Portfolio",
    description:
      "Engineer building LLM agents and full-stack tools alongside the people who use them. MSCS student at UT Austin, UW-Madison CS / DS grad.",
    images: ["https://justinkim.vercel.app/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={cn(
          fontSans.variable,
          fontMono.variable,
          "font-sans antialiased bg-sp-black text-sp-white"
          // cursor hiding lives in globals.css behind a (pointer: fine) media
          // query so touch/stylus users keep native behavior
        )}
      >
        <a
          href="#main-scroll"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:rounded-full focus:bg-sp-green focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-black"
        >
          Skip to content
        </a>
        <LenisProvider>
          <CustomCursor />
          <SpotifyShell>{children}</SpotifyShell>
          <Analytics />
        </LenisProvider>
      </body>
    </html>
  );
}
