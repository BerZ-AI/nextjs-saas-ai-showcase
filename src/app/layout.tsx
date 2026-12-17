import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BERZ//LABS — Full-Stack, AI & Automation Engineering Studio",
  description:
    "Agency-grade Next.js SaaS platforms, autonomous AI workflows, and real-time webhook orchestration engineered for measurable ROI ($5k–$10k+).",
  keywords: [
    "Next.js",
    "SaaS Engineering",
    "AI Automation",
    "Full-Stack Agency",
    "ROI Calculator",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#06070a] text-[#f4f5f8] selection:bg-indigo-500/30 selection:text-indigo-200">
        {children}
      </body>
    </html>
  );
}
