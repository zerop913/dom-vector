import {
  CATALOG_DATA,
  CATALOG_METADATA,
  CatalogItem,
} from "@/data/business/catalog";
import * as XLSX from "xlsx";

export const downloadCatalogAsExcel = () => {
  try {
    // Создаем новую рабочую книгу
    const workbook = XLSX.utils.book_new();

    // Подготавливаем данные для основной таблицы
    const worksheetData = [
      // Заголовки с красивым форматированием
      [
        "ID",
        "Название проекта",
        "Категория",
        "Цена (руб.)",
        "Площадь (м²)",
        "Комнаты",
        "Санузлы",
        "Этажи",
        "Материал стен",
        "Тип фундамента",
        "Система отопления",
        "Утепление",
        "Гарантия (лет)",
        "Срок строительства (дней)",
        "Описание",
        "Особенности",
      ],

      // Данные проектов
      ...CATALOG_DATA.map((item: CatalogItem) => [
        item.id,
        item.name,
        item.category,
        item.price,
        item.area,
        item.rooms,
        item.bathrooms,
        item.floors,
        item.material,
        item.foundation,
        item.heating,
        item.insulation,
        item.warranty,
        item.constructionTime,
        item.description,
        item.features.join("; "),
      ]),
    ];

    // Создаем основной лист с данными каталога
    const mainWorksheet = XLSX.utils.aoa_to_sheet(worksheetData);

    // Настраиваем ширину колонок для лучшего отображения
    const colWidths = [
      { wch: 8 }, // ID
      { wch: 25 }, // Название проекта
      { wch: 15 }, // Категория
      { wch: 15 }, // Цена
      { wch: 12 }, // Площадь
      { wch: 10 }, // Комнаты
      { wch: 10 }, // Санузлы
      { wch: 8 }, // Этажи
      { wch: 18 }, // Материал стен
      { wch: 18 }, // Тип фундамента
      { wch: 20 }, // Система отопления
      { wch: 15 }, // Утепление
      { wch: 12 }, // Гарантия
      { wch: 18 }, // Срок строительства
      { wch: 35 }, // Описание
      { wch: 40 }, // Особенности
    ];
    mainWorksheet["!cols"] = colWidths;

    // Стилизация заголовков (делаем первую строку жирной)
    const headerStyle = {
      font: { bold: true, color: { rgb: "FFFFFF" } },
      fill: { fgColor: { rgb: "1B3A2B" } },
      alignment: { horizontal: "center", vertical: "center" },
      border: {
        top: { style: "thin", color: { rgb: "000000" } },
        bottom: { style: "thin", color: { rgb: "000000" } },
        left: { style: "thin", color: { rgb: "000000" } },
        right: { style: "thin", color: { rgb: "000000" } },
      },
    };

    // Применяем стили к заголовкам
    for (let col = 0; col < worksheetData[0].length; col++) {
      const cellAddress = XLSX.utils.encode_cell({ r: 0, c: col });
      if (!mainWorksheet[cellAddress]) mainWorksheet[cellAddress] = {};
      mainWorksheet[cellAddress].s = headerStyle;
    }

    // Добавляем лист в книгу
    XLSX.utils.book_append_sheet(workbook, mainWorksheet, "Каталог проектов");

    // Создаем дополнительный лист со статистикой
    const statsData = [
      ["Статистика каталога", ""],
      ["", ""],
      ["Общее количество проектов", CATALOG_DATA.length],
      ["Категории", CATALOG_METADATA.categories.join(", ")],
      [
        "Минимальная цена",
        `${CATALOG_METADATA.priceRange.min.toLocaleString("ru-RU")} руб.`,
      ],
      [
        "Максимальная цена",
        `${CATALOG_METADATA.priceRange.max.toLocaleString("ru-RU")} руб.`,
      ],
      ["Минимальная площадь", `${CATALOG_METADATA.areaRange.min} м²`],
      ["Максимальная площадь", `${CATALOG_METADATA.areaRange.max} м²`],
      ["", ""],
      ["Дата выгрузки", new Date().toLocaleDateString("ru-RU")],
      ["Версия каталога", CATALOG_METADATA.version],
    ];

    const statsWorksheet = XLSX.utils.aoa_to_sheet(statsData);
    statsWorksheet["!cols"] = [{ wch: 25 }, { wch: 30 }];

    // Стилизуем заголовок статистики
    const statsHeaderStyle = {
      font: { bold: true, size: 14, color: { rgb: "1B3A2B" } },
      alignment: { horizontal: "center" },
    };
    if (statsWorksheet["A1"]) {
      statsWorksheet["A1"].s = statsHeaderStyle;
    }

    XLSX.utils.book_append_sheet(workbook, statsWorksheet, "Статистика");

    // Записываем и скачиваем файл
    const fileName = `catalog-domvektor-${new Date()
      .toLocaleDateString("ru-RU")
      .replace(/\./g, "-")}.xlsx`;
    XLSX.writeFile(workbook, fileName);

    console.log("Каталог успешно скачан в формате XLSX");
    return true;
  } catch (error) {
    console.error("Ошибка при создании XLSX файла:", error);

    // Fallback - создаем простой текстовый файл
    try {
      const textContent = [
        `${CATALOG_METADATA.title}`,
        `Версия: ${CATALOG_METADATA.version}`,
        `Дата обновления: ${CATALOG_METADATA.lastUpdated}`,
        `Всего проектов: ${CATALOG_METADATA.totalItems}`,
        "",
        "=".repeat(50),
        "",
        ...CATALOG_DATA.map(
          (item) =>
            `${item.id} - ${item.name}\n` +
            `Категория: ${item.category}\n` +
            `Цена: ${item.price.toLocaleString("ru-RU")} руб.\n` +
            `Площадь: ${item.area} м²\n` +
            `Комнаты: ${item.rooms}, Санузлы: ${item.bathrooms}, Этажи: ${item.floors}\n` +
            `Материал: ${item.material}\n` +
            `Фундамент: ${item.foundation}\n` +
            `Отопление: ${item.heating}\n` +
            `Утепление: ${item.insulation}\n` +
            `Гарантия: ${item.warranty} лет\n` +
            `Срок строительства: ${item.constructionTime} дней\n` +
            `Описание: ${item.description}\n` +
            `Особенности: ${item.features.join(", ")}\n` +
            "-".repeat(30) +
            "\n"
        ),
      ].join("\n");

      const blob = new Blob([textContent], {
        type: "text/plain;charset=utf-8;",
      });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);

      link.setAttribute("href", url);
      link.setAttribute(
        "download",
        `catalog-domvektor-${new Date().getFullYear()}.txt`
      );
      link.style.visibility = "hidden";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      return true;
    } catch (fallbackError) {
      console.error("Ошибка при создании резервного файла:", fallbackError);
      alert(
        "Произошла ошибка при скачивании каталога. Пожалуйста, обратитесь к менеджеру."
      );
      return false;
    }
  }
};

export const getCatalogStats = () => {
  return {
    totalProjects: CATALOG_DATA.length,
    categories: CATALOG_METADATA.categories,
    priceRange: CATALOG_METADATA.priceRange,
    areaRange: CATALOG_METADATA.areaRange,
    averagePrice: Math.round(
      CATALOG_DATA.reduce((sum, item) => sum + item.price, 0) /
        CATALOG_DATA.length
    ),
    averageArea: Math.round(
      CATALOG_DATA.reduce((sum, item) => sum + item.area, 0) /
        CATALOG_DATA.length
    ),
  };
};
