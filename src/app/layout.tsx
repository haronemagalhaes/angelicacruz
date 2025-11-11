// src/app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// ✅ O import da imagem aqui é opcional — o Next usa /public automaticamente
// import angelica from "@/public/angelica.png";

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
    icon: "/angelica.png", // ✅ Caminho correto (arquivo dentro de /public)
    shortcut: "/image.png",
    apple: "/image.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <head>
        {/* ✅ fallback para navegadores */}
        <link rel="icon" href="/angelica.png" sizes="any" />
        <link rel="apple-touch-icon" href="/angelica.png" />
        <meta name="theme-color" content="#0f172a" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </head>

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0f172a] text-white`}
        style={{
          backgroundColor: "#0f172a",
          overscrollBehaviorY: "none",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {children}

        {/* Proteção extra contra fundo branco no mobile */}
        <style>{`
          html, body {
            background-color: #0f172a !important;
            min-height: 100dvh;
            overscroll-behavior-y: none;
            color-scheme: dark;
          }
          #root, #__next { min-height: 100dvh; }
        `}</style>
      </body>
    </html>
  );
}
