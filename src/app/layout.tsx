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
  title: "Angélica Cruz | Nutricionista",
  description: "Nutrição com leveza, consciência e propósito.",
  icons: {
    icon: "/angelica.png", // ícone do navegador
  },
  openGraph: {
    title: "Angélica Cruz | Nutricionista",
    description: "Nutrição com leveza, consciência e propósito.",
    // url: "https://angelicacruz.vercel.app/",
    siteName: "Angélica Cruz | Nutricionista",
    images: [
      {
        url: "/image.png", // ✅ sua nova imagem
        width: 1200,
        height: 630,
        alt: "Logo Angélica Cruz",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Angélica Cruz | Nutricionista",
    description: "Nutrição com leveza, consciência e propósito.",
    images: ["/logo-preview.png"], // mesma imagem
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
