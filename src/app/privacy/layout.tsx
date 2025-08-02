import type { Metadata } from "next";
import { COMPANY_NAME } from "@/data/business/company";

export const metadata: Metadata = {
  title: `Политика конфиденциальности - ${COMPANY_NAME}`,
  description:
    "Политика конфиденциальности ДомВектор. Информация о том, как мы собираем, используем и защищаем ваши персональные данные.",
  keywords: [
    "политика конфиденциальности",
    "защита данных",
    "персональные данные",
    "конфиденциальность ДомВектор",
    "обработка данных",
  ],
  openGraph: {
    title: `Политика конфиденциальности - ${COMPANY_NAME}`,
    description: "Политика конфиденциальности ДомВектор.",
    type: "website",
  },
  robots: "noindex, nofollow",
};

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
