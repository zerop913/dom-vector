export interface ProjectImage {
  url: string;
  alt: string;
  type: "main" | "progress" | "interior" | "exterior";
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  location: string;
  year: number;
  area: number;
  rooms: number;
  price: number;
  duration: number;
  description: string;
  features: string[];
  images: ProjectImage[];
  status: "completed" | "in-progress" | "design";
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "project-001",
    title: "Дом семьи Петровых",
    category: "Каркасный дом",
    location: "Московская область, г. Одинцово",
    year: 2024,
    area: 120,
    rooms: 3,
    price: 1800000,
    duration: 45,
    description:
      "Уютный каркасный дом для молодой семьи с детьми. Проект включал полную отделку, ландшафтный дизайн и систему умного дома.",
    features: [
      "Энергоэффективное отопление",
      "Панорамные окна",
      "Терраса 25 м²",
      "Система умный дом",
    ],
    images: [
      {
        url: "/portfolio/house-01-main.png",
        alt: "Общий вид дома семьи Петровых",
        type: "main",
      },
    ],
    status: "completed",
  },
  {
    id: "project-002",
    title: "Загородная резиденция",
    category: "Дом из бруса",
    location: "Тульская область, д. Ясная Поляна",
    year: 2024,
    area: 180,
    rooms: 5,
    price: 3200000,
    duration: 75,
    description:
      "Премиальный дом из клееного бруса с сауной и гостевым домиком. Реализован в стиле современного шале.",
    features: [
      "Сауна с комнатой отдыха",
      "Камин в гостиной",
      "Гостевой домик",
      "Подогрев дорожек",
    ],
    images: [
      {
        url: "/portfolio/house-02-main.png",
        alt: "Загородная резиденция из бруса",
        type: "main",
      },
    ],
    status: "completed",
  },
  {
    id: "project-003",
    title: "Кирпичный особняк",
    category: "Кирпичный дом",
    location: "Калужская область, КП Березки",
    year: 2024,
    area: 250,
    rooms: 6,
    price: 5500000,
    duration: 120,
    description:
      "Роскошный кирпичный дом с цокольным этажом и встроенным гаражом. Высококлассная отделка премиум-материалами.",
    features: [
      "Цокольный этаж",
      "Встроенный гараж на 2 авто",
      "Винный погреб",
      "Система климат-контроля",
    ],
    images: [
      {
        url: "/portfolio/house-03-main.png",
        alt: "Кирпичный особняк",
        type: "main",
      },
    ],
    status: "completed",
  },
  {
    id: "project-004",
    title: "Эко-дом будущего",
    category: "Каркасный дом",
    location: "Владимирская область, п. Солнечный",
    year: 2025,
    area: 140,
    rooms: 4,
    price: 2200000,
    duration: 60,
    description:
      "Инновационный каркасный дом с солнечными панелями и системой рекуперации воздуха. Проект находится в стадии реализации.",
    features: [
      "Солнечные панели",
      "Рекуперация воздуха",
      "Тепловой насос",
      "Накопители дождевой воды",
    ],
    images: [
      {
        url: "/portfolio/house-04-main.png",
        alt: "Эко-дом с солнечными панелями",
        type: "main",
      },
    ],
    status: "in-progress",
  },
  {
    id: "project-005",
    title: "Современный минимализм",
    category: "Монолитный дом",
    location: "Подмосковье, г. Королёв",
    year: 2024,
    area: 200,
    rooms: 4,
    price: 4800000,
    duration: 90,
    description:
      "Стильный монолитный дом в стиле минимализм. Большие окна, открытые пространства и современные технологии.",
    features: [
      "Панорамное остекление",
      "Открытая планировка",
      "Теплый пол",
      "Автоматизация освещения",
    ],
    images: [
      {
        url: "/portfolio/house-05-main.png",
        alt: "Современный минималистичный дом",
        type: "main",
      },
    ],
    status: "completed",
  },
  {
    id: "project-006",
    title: "Семейное гнездышко",
    category: "Газобетонный дом",
    location: "Рязанская область, с. Константиново",
    year: 2023,
    area: 160,
    rooms: 5,
    price: 2800000,
    duration: 65,
    description:
      "Просторный газобетонный дом для большой семьи. Уютная атмосфера и продуманная планировка для комфортной жизни.",
    features: [
      "Мансардный этаж",
      "Крытая веранда",
      "Детская игровая зона",
      "Кладовая и подсобные помещения",
    ],
    images: [
      {
        url: "/portfolio/house-06-main.png",
        alt: "Семейный газобетонный дом",
        type: "main",
      },
    ],
    status: "completed",
  },
];

export const PORTFOLIO_STATS = {
  totalProjects: 50,
  yearsOfExperience: 5,
  happyClients: 200,
  qualityRate: 100,
};

export const PORTFOLIO_METADATA = {
  title: "Портфолио реализованных проектов",
  description:
    "Более 50 успешно реализованных проектов домов различной сложности. Каждый дом - это уникальная история и воплощение мечты наших клиентов.",
  keywords: [
    "портфолио",
    "строительство домов",
    "реализованные проекты",
    "каркасные дома",
    "дома из бруса",
    "кирпичные дома",
  ],
};
