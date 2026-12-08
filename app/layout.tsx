import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeScript } from "@/components/theme-script";

const sans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-serif",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "enpausa T1 — El teléfono que no te roba el tiempo",
  description:
    "Teléfono compacto de teclas con protección integrada de fábrica. WhatsApp, Gmail, Maps, Google Fotos, Spotify y tu banco funcionan; redes sociales, apuestas y contenido para adultos bloqueados de raíz. Desde 129 €.",
  keywords: [
    "teléfono detox",
    "móvil minimalista",
    "dumbphone",
    "primer móvil",
    "desconexión digital",
    "teléfono para mayores",
    "Android MDM",
  ],
  openGraph: {
    title: "enpausa T1 — Todo lo que necesitas. Nada que te robe el tiempo.",
    description:
      "WhatsApp, Maps, Spotify y banca. Sin Instagram, sin TikTok, sin navegador libre. Bloqueado a nivel de sistema, no con fuerza de voluntad.",
    type: "website",
    locale: "es_ES",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#F4F2EC",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${sans.variable} ${serif.variable} ${mono.variable} light`} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="bg-bg font-sans text-fg antialiased">{children}</body>
    </html>
  );
}
