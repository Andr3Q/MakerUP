import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://makerupstudio.com.br"),
  title: "Maker Up Studio — Design que converte e impressiona",
  description:
    "Studio de design especializado em branding, identidade visual e social media. Transformamos marcas em experiências visuais que geram resultados. Planos a partir de R$300.",
  keywords: [
    "design", "branding", "identidade visual", "social media", "designer",
    "studio de design", "logotipo", "criação de marca", "design para instagram",
    "design gráfico", "maker up studio",
  ],
  authors: [{ name: "Maker Up Studio" }],
  creator: "Maker Up Studio",
  openGraph: {
    title: "Maker Up Studio — Design que converte e impressiona",
    description:
      "Transformamos marcas em experiências visuais que geram resultados. Branding, social media e identidade visual a partir de R$300.",
    siteName: "Maker Up Studio",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/hero-bg.png",
        width: 1200,
        height: 630,
        alt: "Maker Up Studio — Design que converte e impressiona",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maker Up Studio — Design que converte e impressiona",
    description:
      "Branding, social media e identidade visual que geram resultados. Planos a partir de R$300.",
    images: ["/hero-bg.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
