import type { Metadata } from "next";
import { Cormorant_Garamond, Aboreto, Montserrat } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const aboreto = Aboreto({
  variable: "--font-aboreto",
  subsets: ["latin"],
  weight: ["400"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Deer Designer Family Law, P.L.L.C. | Divorce & Family Law Attorneys",
  description:
    "Deer Designer Family Law, P.L.L.C. — Board-Certified Family Law Specialists serving Durham, Raleigh, Cary, the Triangle, and throughout North Carolina.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${aboreto.variable} ${montserrat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
