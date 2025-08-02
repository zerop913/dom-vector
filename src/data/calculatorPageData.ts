import { Building, Home, Zap } from "lucide-react";

export const CALCULATOR_PAGE_INCLUDED_FEATURES = [
  {
    category: "Конструкция",
    icon: Building,
    items: [
      "Каркас из клееного бруса",
      "Современное утепление",
      "Пароизоляция",
      "Гидроизоляция",
    ],
  },
  {
    category: "Отделка",
    icon: Home,
    items: [
      "Внутренняя отделка",
      "Наружная облицовка",
      "Напольное покрытие",
      "Потолочные работы",
    ],
  },
  {
    category: "Коммуникации",
    icon: Zap,
    items: ["Электропроводка", "Сантехника", "Отопление", "Вентиляция"],
  },
];
