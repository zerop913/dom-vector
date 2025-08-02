import { Building, Zap, Square, Home, Hammer } from "lucide-react";
import { HouseType, AdditionalOption } from "@/types/calculatorTypes";

export const HOUSE_TYPES: HouseType[] = [
  {
    value: "small",
    label: "Каркасный дом",
    basePrice: 1200000,
    area: "80-120 м²",
    rooms: "2-3 комнаты",
    description: "Экономичный и быстровозводимый",
    image: "🏠",
  },
  {
    value: "medium",
    label: "Дом из бруса",
    basePrice: 2500000,
    area: "120-180 м²",
    rooms: "3-4 комнаты",
    description: "Экологичный и теплый",
    image: "🏡",
  },
  {
    value: "large",
    label: "Кирпичный дом",
    basePrice: 4500000,
    area: "180-300 м²",
    rooms: "4-6 комнат",
    description: "Надежный и долговечный",
    image: "🏰",
  },
];

export const ADDITIONAL_OPTIONS: AdditionalOption[] = [
  {
    value: "foundation",
    label: "Усиленный фундамент",
    price: 300000,
    description: "Монолитная плита с дополнительным армированием",
    category: "foundation",
    icon: Building,
  },
  {
    value: "insulation",
    label: "Дополнительное утепление",
    price: 200000,
    description: "Энергоэффективные материалы для экономии тепла",
    category: "energy",
    icon: Zap,
  },
  {
    value: "terrace",
    label: "Открытая терраса",
    price: 400000,
    description: "Просторная терраса с навесом 25-40 м²",
    category: "comfort",
    icon: Square,
  },
  {
    value: "garage",
    label: "Встроенный гараж",
    price: 800000,
    description: "Отапливаемый гараж на 1-2 автомобиля",
    category: "comfort",
    icon: Home,
  },
  {
    value: "heating",
    label: "Система отопления",
    price: 350000,
    description: "Газовое отопление с теплыми полами",
    category: "comfort",
    icon: Hammer,
  },
];

export const CALCULATOR_STEPS = [
  { id: "house", label: "Тип дома" },
  { id: "options", label: "Опции" },
  { id: "result", label: "Результат" },
];
