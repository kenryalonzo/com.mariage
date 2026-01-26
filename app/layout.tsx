import type { Metadata } from "next";
import { Geist_Mono, Great_Vibes, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fontBody = Plus_Jakarta_Sans({ variable: "--font-body", subsets: ["latin"] });
const fontDisplay = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
});
const fontScript = Great_Vibes({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
});
const fontCode = Geist_Mono({ variable: "--font-code", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mariage",
  description: "Site de mariage",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${fontBody.variable} ${fontDisplay.variable} ${fontScript.variable} ${fontCode.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
