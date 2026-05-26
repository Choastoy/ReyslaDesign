import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Reysla Fisher | Designer Gráfico & UI/UX",
  description:
    "Reysla Fisher é uma designer gráfico e UI/UX especialista em criar identidades visuais memoráveis, interfaces digitais e experiências de marca únicas que conectam pessoas e negócios.",
  keywords: [
    "designer gráfico",
    "UI/UX designer",
    "identidade visual",
    "design de interface",
    "branding",
    "Reysla Fisher",
    "design criativo",
    "designer freelancer",
    "criação de logotipo",
    "design digital",
  ],
  authors: [{ name: "Reysla Fisher" }],
  creator: "Reysla Fisher",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://reyslafisher.com",
    siteName: "Reysla Fisher Design",
    title: "Reysla Fisher | Designer Gráfico & UI/UX",
    description:
      "Design que conta histórias. Identidades visuais, interfaces e experiências de marca que deixam uma marca duradoura.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reysla Fisher | Designer Gráfico & UI/UX",
    description: "Design que conta histórias. Identidades visuais, interfaces e experiências de marca únicas.",
    creator: "@reyslafisher",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://reyslafisher.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        <link rel="canonical" href="https://reyslafisher.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Reysla Fisher",
              jobTitle: "Designer Gráfico & UI/UX",
              url: "https://reyslafisher.com",
              sameAs: [],
              knowsAbout: [
                "Design Gráfico",
                "UI/UX Design",
                "Identidade Visual",
                "Branding",
                "Design de Interface",
              ],
            }),
          }}
        />
      </head>
      <body
        style={{
          fontFamily: "var(--font-inter), sans-serif",
          backgroundColor: "var(--bg-primary)",
          color: "var(--text-primary)",
        }}
        className="min-h-full"
      >
        {children}
      </body>
    </html>
  );
}
