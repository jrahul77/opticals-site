import type { Metadata } from "next";
import "./globals.css";
import { BRAND_LOGO_TEXT } from "@/lib/defaults";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,500;0,600;0,700;0,800;1,500;1,600;1,700;1,800&family=Sora:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body bg-[#FDF6EC] text-[#2D1B14] antialiased selection:bg-[#D95D39]/20 selection:text-[#2D1B14]">
        {children}
      </body>
    </html>
  );
}
