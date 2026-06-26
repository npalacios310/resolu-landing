import type { Metadata, Viewport } from "next";
import { Poppins, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

const SITE_URL = "https://resolu.ai";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Resolu — La IA que cierra mientras tu equipo duerme",
    template: "%s · Resolu",
  },
  description:
    "Resolu capta, califica, agenda y cierra ventas por WhatsApp e Instagram con agentes IA. Mira tu Embudo Kanban moverse solo, en tiempo real.",
  keywords: [
    "agente IA ventas",
    "WhatsApp Business API",
    "embudo de ventas IA",
    "conversational commerce",
    "automatización de ventas",
  ],
  authors: [{ name: "Resolu" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: SITE_URL,
    siteName: "Resolu",
    title: "Resolu — La IA que cierra mientras tu equipo duerme",
    description:
      "Agentes IA que captan, califican, agendan y cierran por WhatsApp e Instagram. Tu Embudo Kanban, operado por IA.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Resolu — La IA que cierra mientras tu equipo duerme",
    description: "Agentes IA que venden por WhatsApp e Instagram. Tu embudo, operado por IA.",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08070f" },
    { media: "(prefers-color-scheme: light)", color: "#f6f5ff" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Runs before paint to avoid a theme flash. Defaults to dark.
const themeInit = `(function(){try{var t=localStorage.getItem('resolu-theme');document.documentElement.setAttribute('data-theme',t==='light'?'light':'dark');}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      data-theme="dark"
      suppressHydrationWarning
      className={`${poppins.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="min-h-screen overflow-x-hidden">{children}</body>
    </html>
  );
}
