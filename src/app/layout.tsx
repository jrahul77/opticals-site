import type { Metadata } from "next";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import "./globals.css";

const fontDisplay = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
});

const fontBody = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "thrumble.opticals — Precision Optometry, Designer Eyewear & Optical Lab ERP",
  description:
    "Browse authentic designer frames, digital progressive and blue-cut lenses, global eyewear brands, and store branches with optical labs — powered live by thrumble.opticals ERP.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontDisplay.variable} ${fontBody.variable}`}>
      <body className="font-body bg-[#FFFFFF] text-[#111214] antialiased selection:bg-[#0284C7]/15 selection:text-[#111214]">
        {children}
      </body>
    </html>
  );
}
