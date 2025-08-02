import type { Metadata } from "next";
import { COMPANY_NAME } from "@/data/business/company";

export const metadata: Metadata = {
  title: `Портфолио - ${COMPANY_NAME}`,
  description:
    "Посмотрите примеры наших работ - готовые переносные дома, построенные командой ДомВектор. Фотографии проектов, планировки и варианты отделки.",
  keywords: [
    "портфолио ДомВектор",
    "примеры домов",
    "готовые проекты домов",
    "фото переносных домов",
    "реализованные проекты",
    "галерея домов",
    "построенные дома",
  ],
  openGraph: {
    title: `Портфолио - ${COMPANY_NAME}`,
    description:
      "Посмотрите примеры наших работ - готовые переносные дома, построенные командой ДомВектор.",
    type: "website",
  },
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
