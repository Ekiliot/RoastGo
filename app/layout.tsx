import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ROAST & GO — Онлайн-меню кофеен в Кишинёве | Meniu online Chișinău",
  description:
    "Интерактивное QR-меню сети мини-кофеен Roast & Go в Кишинёве: классика, авторские рафы, холодный кофе, матча и свежая выпечка.",
};

export const viewport: Viewport = {
  themeColor: "#F5F2EB",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#F5F2EB] text-[#231F1E] font-sans selection:bg-[#C86D3B]/20 selection:text-[#231F1E]">
        {children}
      </body>
    </html>
  );
}
