import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "XArticles - Never Lose Track of Your X Articles",
  description: "Track your reading progress, discover new content, and follow your favorite authors on X. 100% privacy focused - all data stored locally in your browser.",
  keywords: ["X", "Twitter", "articles", "reading tracker", "Chrome extension", "privacy"],
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "XArticles - Never Lose Track of Your X Articles",
    description: "Track your reading progress, discover new content, and follow your favorite authors on X.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "XArticles - Never Lose Track of Your X Articles",
    description: "Track your reading progress, discover new content, and follow your favorite authors on X.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
