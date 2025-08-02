import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GlobalModalManager } from "@/components/modals/GlobalModalManager";
import { FONT_LINKS } from "@/data/ui/fonts";
import { COMPANY_NAME, COMPANY_DESCRIPTION } from "@/data/business/company";

export const metadata: Metadata = {
  title: COMPANY_NAME,
  description: COMPANY_DESCRIPTION,
  keywords: [
    "строительство домов",
    "каркасные дома",
    "СИП панели",
    "загородное строительство",
  ],
  authors: [{ name: COMPANY_NAME }],
  robots: "index, follow",
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.svg",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#1B3A2B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <head>
        {FONT_LINKS.map((href) => (
          <link key={href} href={href} rel="stylesheet" />
        ))}
      </head>
      <body
        className="font-main bg-[#F9F9F6] text-[#232323] antialiased"
        suppressHydrationWarning={true}
      >
        <Header />
        <main className="pt-16 sm:pt-[72px] lg:pt-20">{children}</main>
        <Footer />
        <GlobalModalManager />
      </body>
    </html>
  );
}
