import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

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
  title: "EVIL-AI | Investigating the Dark Side of AI",
  description:
    "EVIL-AI is a Tampere University research project investigating and mitigating the potential negative impacts of AI agents. Funded by the Jane and Aatos Erkko Foundation.",
  keywords: [
    "EVIL-AI",
    "artificial intelligence",
    "AI safety",
    "AI ethics",
    "Tampere University",
    "AI agents",
    "responsible AI",
  ],
  authors: [{ name: "EVIL-AI Research Team" }],
  openGraph: {
    title: "EVIL-AI | Investigating the Dark Side of AI",
    description:
      "Where we investigate the dark side of AI to understand and mitigate its risks for responsible use.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
