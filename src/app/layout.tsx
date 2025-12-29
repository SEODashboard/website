import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SEO Dashboard - Free & Open Source SEO Tool for Agencies",
  description: "The SEO Command Center for Agencies. Track keywords, manage content workflows, build backlinks, and protect your brands. Self-hosted, own your data.",
  keywords: "SEO dashboard, keyword tracking, backlink management, content workflow, brand protection, self-hosted SEO tool",
  openGraph: {
    title: "SEO Dashboard - Free & Open Source",
    description: "Track keywords, manage content, build backlinks. Self-hosted SEO tool for agencies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
