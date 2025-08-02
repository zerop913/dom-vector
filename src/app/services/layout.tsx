import type { Metadata } from "next";
import { COMPANY_NAME } from "@/data/business/company";

export const metadata: Metadata = {
  title: `Услуги - ${COMPANY_NAME}`,
  description:
    "Полный спектр услуг по строительству переносных домов от ДомВектор: проектирование, строительство, отделка, установка инженерных систем. Качество и надёжность гарантированы.",
  keywords: [
    "услуги строительства",
    "строительство домов под ключ",
    "проектирование домов",
    "отделка домов",
    "инженерные системы",
    "переносные дома услуги",
    "ДомВектор услуги",
  ],
  openGraph: {
    title: `Услуги - ${COMPANY_NAME}`,
    description:
      "Полный спектр услуг по строительству переносных домов от ДомВектор.",
    type: "website",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
