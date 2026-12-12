import type { Metadata, Viewport } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { Disclaimer } from "@/components/disclaimer";

const serif = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
});
const sans = DM_Sans({ variable: "--font-sans-body", subsets: ["latin"] });

const SITE_URL = "https://tarraula.us";
const TITLE = "Diseño de interiores en El Salvador · Tarraula";
const DESCRIPTION =
  "Estudio de diseño de interiores en El Salvador desde 1967. Interiorismo y decoración de casas y negocios, con proyectos llave en mano y asesoramiento personalizado.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s · Tarraula" },
  description: DESCRIPTION,
  applicationName: "Tarraula",
  keywords: [
    "diseño de interiores El Salvador",
    "interiorismo El Salvador",
    "decoración de interiores San Salvador",
    "diseñador de interiores El Salvador",
    "estudio de interiorismo",
    "proyectos llave en mano",
    "remodelación de casas",
    "diseño de interiores comercial",
    "Tarraula",
  ],
  category: "design",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Tarraula",
    locale: "es_SV",
    url: "/",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = { themeColor: "#2d292a" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-SV" className={`${serif.variable} ${sans.variable} antialiased`}>
      <body>
        {children}
        <Disclaimer />
      </body>
    </html>
  );
}
