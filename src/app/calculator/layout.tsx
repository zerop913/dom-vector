import type { Metadata } from "next";
import { COMPANY_NAME } from "@/data/business/company";

export const metadata: Metadata = {
  title: `Калькулятор стоимости - ${COMPANY_NAME}`,
  description:
    "Рассчитайте предварительную стоимость строительства переносного дома с помощью онлайн-калькулятора ДомВектор. Быстро и удобно узнайте примерную цену вашего проекта.",
  keywords: [
    "калькулятор стоимости дома",
    "расчет цены строительства",
    "стоимость переносного дома",
    "онлайн калькулятор",
    "цена строительства дома",
    "расчет стоимости ДомВектор",
  ],
  openGraph: {
    title: `Калькулятор стоимости - ${COMPANY_NAME}`,
    description:
      "Рассчитайте предварительную стоимость строительства переносного дома с помощью онлайн-калькулятора.",
    type: "website",
  },
};

export default function CalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
