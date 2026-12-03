import { SpeedInsights } from "@vercel/speed-insights/next"
import type { Metadata } from "next";
import { Geist, Geist_Mono, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import "./gaming.css";
import ThemeProvider from "@/components/site/theme-provider";
import {SiteHeader, SiteFooter} from "@/components/site/site-shell";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const displayFont=Barlow_Condensed({variable:"--font-display",subsets:["latin"],weight:["600","700","800"],display:"swap"});

export const metadata: Metadata = {
  title: "Sky Moon Net | Warnet Gaming",
  description: "Sky Moon Net, tempat rental PC gaming dan komunitas di Lelateng dan Dauhwaru, Jembrana, Bali. Lihat fasilitas, paket harga, lokasi, dan booking melalui Discord.",
  keywords: ["Sky Moon Net", "warnet Jembrana", "PC gaming Negara", "warnet Lelateng", "warnet Dauhwaru"],
  authors: [{ name: "Moon Team" }],
  icons: {
    icon: "/media/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${displayFont.variable} antialiased`}
      >
        <ThemeProvider><a className="skip-link" href="#main-content">Lewati ke konten</a><SiteHeader />{children}<SiteFooter /><Toaster /></ThemeProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
