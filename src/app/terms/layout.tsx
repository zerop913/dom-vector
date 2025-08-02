import type { Metadata } from "next";
import { COMPANY_NAME } from "@/data/business/company";

export const metadata: Metadata = {
  title: `Пользовательское соглашение - ${COMPANY_NAME}`,
  description:
    "Пользовательское соглашение ДомВектор. Условия использования сайта и услуг компании по строительству переносных домов.",
  keywords: [
    "пользовательское соглашение",
    "условия использования",
    "договор оферты",
    "соглашение ДомВектор",
    "правила сайта",
  ],
  openGraph: {
    title: `Пользовательское соглашение - ${COMPANY_NAME}`,
    description: "Пользовательское соглашение ДомВектор.",
    type: "website",
  },
  robots: "noindex, nofollow",
};

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
