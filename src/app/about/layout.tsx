import type { Metadata } from "next";
import { COMPANY_NAME } from "@/data/business/company";

export const metadata: Metadata = {
  title: `О компании - ${COMPANY_NAME}`,
  description:
    "Узнайте больше о компании ДомВектор - эксперте в строительстве переносных домов под ключ. Наша история, принципы работы и команда профессионалов.",
  keywords: [
    "о компании ДомВектор",
    "строительная компания",
    "переносные дома",
    "команда профессионалов",
    "опыт строительства",
    "принципы работы",
  ],
  openGraph: {
    title: `О компании - ${COMPANY_NAME}`,
    description:
      "Узнайте больше о компании ДомВектор - эксперте в строительстве переносных домов под ключ.",
    type: "website",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
