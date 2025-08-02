import type { Metadata } from "next";
import { COMPANY_NAME } from "@/data/business/company";

export const metadata: Metadata = {
  title: `Отзывы клиентов - ${COMPANY_NAME}`,
  description:
    "Читайте отзывы наших клиентов о строительстве переносных домов с ДомВектор. Реальные истории и впечатления от сотрудничества с нашей компанией.",
  keywords: [
    "отзывы о ДомВектор",
    "отзывы клиентов",
    "мнения о строительстве",
    "отзывы о переносных домах",
    "клиентский опыт",
    "рекомендации клиентов",
  ],
  openGraph: {
    title: `Отзывы клиентов - ${COMPANY_NAME}`,
    description:
      "Читайте отзывы наших клиентов о строительстве переносных домов с ДомВектор.",
    type: "website",
  },
};

export default function ReviewsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
