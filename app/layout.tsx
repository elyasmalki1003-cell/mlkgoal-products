import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MLKgoal | Maillots de football latino‑américains",
  description: "Catalogue e‑commerce de maillots officiels des plus grands clubs d’Amérique latine. Livraison rapide, tailles S‑XXL.",
  keywords: ["maillot football", "jersey", "Amérique latine", "Brésil", "Argentine", "Colombie", "Mexique", "Uruguay", "Chili", "Pérou", "Équateur"],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://mlkgoal-products.vercel.app",
    title: "MLKgoal | Maillots de football latino‑américains",
    description: "Catalogue e‑commerce de maillots officiels des plus grands clubs d’Amérique latine.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "MLKgoal" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MLKgoal | Maillots de football latino‑américains",
    description: "Catalogue e‑commerce de maillots officiels des plus grands clubs d’Amérique latine.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="antialiased bg-background text-foreground min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
