import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Studio Horizon — Contemporary Portfolio",
    template: "%s | Studio Horizon",
  },
  description:
    "Responsive portfolio experience showcasing photography, design, and illustration projects for discerning clients.",
  metadataBase: new URL("https://agentic-ce0492c4.vercel.app"),
  openGraph: {
    title: "Studio Horizon — Contemporary Portfolio",
    description:
      "Discover tailored creative direction, photography, and design work by Studio Horizon.",
    url: "https://agentic-ce0492c4.vercel.app",
    siteName: "Studio Horizon",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Studio Horizon — Contemporary Portfolio",
    description:
      "Explore immersive photography, design, and illustration projects from Studio Horizon.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${openSans.variable} bg-[color:var(--background)] text-neutral-900 antialiased`}
      >
        <SiteHeader />
        <main className="mx-auto min-h-[calc(100vh-200px)] max-w-6xl px-6 pb-16 pt-16 lg:px-8 lg:pb-24 lg:pt-20">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
