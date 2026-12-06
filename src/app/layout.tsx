import type { Metadata } from "next";
import { Fraunces, Sora } from "next/font/google";
import "./globals.css";
import { BRAND_LOGO_TEXT } from "@/lib/defaults";

const fontDisplay = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

const fontBody = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: `${BRAND_LOGO_TEXT} — Independent Eyewear Atelier, Optometry Studios & Lab ERP`,
  description:
    `Browse independent designer frames, digital progressive and blue-light lenses, FSA/HSA-eligible eyewear, and US optometry studios with in-house optical labs — powered live by ${BRAND_LOGO_TEXT} ERP.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontDisplay.variable} ${fontBody.variable}`}>
      <body className="font-body bg-[#FDF6EC] text-[#2D1B14] antialiased selection:bg-[#D95D39]/20 selection:text-[#2D1B14]">
        {children}
      </body>
    </html>
  );
}
