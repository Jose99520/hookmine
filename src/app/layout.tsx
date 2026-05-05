import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HookMine - AI-Powered Intelligence Platform for Creators",
  description:
    "Transform competitor content into your winning strategy. HookMine analyzes viral patterns, extracts high-performing hooks, and generates actionable scripts for TikTok, YouTube, Instagram, and more.",
  keywords: [
    "AI content analysis",
    "viral content",
    "TikTok strategy",
    "YouTube growth",
    "content intelligence",
    "hook extraction",
    "competitor analysis",
    "social media automation",
  ],
  authors: [{ name: "HookMine" }],
  openGraph: {
    title: "HookMine - AI-Powered Intelligence Platform",
    description: "Turn competitor content into your winning strategy",
    url: "https://hookmine.ai",
    siteName: "HookMine",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "HookMine Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HookMine - AI-Powered Intelligence Platform",
    description: "Turn competitor content into your winning strategy",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://hookmine.ai",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
