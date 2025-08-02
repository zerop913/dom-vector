import {
  Shield,
  Heart,
  Leaf,
  Target,
  Building,
  Award,
  Users,
  Star,
} from "lucide-react";

export const ABOUT_PRINCIPLES = [
  {
    icon: Shield,
    title: "Качество",
    description:
      "Мы используем только проверенные материалы и современные технологии строительства для создания долговечных и надёжных домов.",
  },
  {
    icon: Heart,
    title: "Индивидуальность",
    description:
      "Каждый проект уникален. Мы учитываем пожелания клиента, особенности участка и создаём дом мечты.",
  },
  {
    icon: Leaf,
    title: "Экологичность",
    description:
      "Заботимся об окружающей среде, используя безопасные материалы и энергоэффективные решения.",
  },
  {
    icon: Target,
    title: "Прозрачность",
    description:
      "Полная открытость на всех этапах работы. Никаких скрытых платежей и неожиданностей.",
  },
];

export const ABOUT_STATS = [
  { number: "500+", label: "Построенных домов", icon: Building },
  { number: "15", label: "Лет опыта", icon: Award },
  { number: "50+", label: "Специалистов", icon: Users },
  { number: "100%", label: "Довольных клиентов", icon: Star },
];
