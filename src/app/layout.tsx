import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const serif = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
});
const sans = DM_Sans({ variable: "--font-sans-body", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tarraula · Estudio de interiorismo en El Salvador",
  description:
    "Más de 50 años transformando casas y negocios en El Salvador y España. Del primer boceto a la llave en mano.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${serif.variable} ${sans.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
