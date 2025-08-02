import React from "react";
import { Shield, Lock } from "lucide-react";
import { COMPANY_NAME, COMPANY_CONTACTS } from "@/data/business/company";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#F9F9F6]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <div className="flex items-center justify-center mb-4 sm:mb-6">
              <Shield className="h-12 w-12 sm:h-16 sm:w-16 text-[#1B3A2B]" />
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-[#1B3A2B] mb-4 sm:mb-6 px-4">
              Политика конфиденциальности
            </h1>
            <div className="w-16 sm:w-24 h-1 bg-[#F2C14E] mx-auto mb-4 sm:mb-6"></div>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
              Мы серьезно относимся к защите ваших персональных данных и
              соблюдаем все требования российского законодательства
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 lg:p-8 xl:p-12">
            <div className="prose prose-sm sm:prose-base lg:prose-lg max-w-none">
              <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#1B3A2B] mb-4 sm:mb-6 flex items-center">
                1. Сбор персональных данных
              </h2>

              <p className="text-gray-700 leading-relaxed mb-6">
                Мы собираем только ту информацию, которая необходима для
                предоставления наших строительных услуг:
              </p>

              <ul className="text-gray-700 space-y-2 mb-8 pl-6">
                <li>• Контактные данные (имя, телефон, email, адрес)</li>
                <li>• Информацию о проекте и требованиях к строительству</li>
                <li>• Данные о предпочтениях и пожеланиях клиента</li>
                <li>• Техническую информацию о посещении сайта</li>
              </ul>

              <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#1B3A2B] mb-4 sm:mb-6">
                2. Использование персональных данных
              </h2>

              <p className="text-gray-700 leading-relaxed mb-6">
                Ваши персональные данные используются исключительно для:
              </p>

              <ul className="text-gray-700 space-y-2 mb-8 pl-6">
                <li>• Связи с вами по вопросам строительства</li>
                <li>• Подготовки коммерческих предложений</li>
                <li>• Консультирования по строительным проектам</li>
                <li>• Улучшения качества наших услуг</li>
                <li>• Выполнения договорных обязательств</li>
              </ul>

              <h2 className="text-2xl font-bold text-[#1B3A2B] mb-6">
                3. Защита данных
              </h2>

              <p className="text-gray-700 leading-relaxed mb-6">
                Мы применяем современные методы защиты информации:
              </p>

              <ul className="text-gray-700 space-y-2 mb-8 pl-6">
                <li>• SSL-шифрование при передаче данных</li>
                <li>• Ограниченный доступ к базам данных</li>
                <li>• Регулярное резервное копирование</li>
                <li>• Соблюдение требований ФЗ-152 "О персональных данных"</li>
                <li>• Обучение сотрудников правилам обработки данных</li>
              </ul>

              <h2 className="text-2xl font-bold text-[#1B3A2B] mb-6">
                4. Сроки хранения данных
              </h2>

              <ul className="text-gray-700 space-y-2 mb-8 pl-6">
                <li>
                  • Контактные данные — 3 года с момента последнего обращения
                </li>
                <li>• Проектная документация — в соответствии с договором</li>
                <li>
                  • Данные о выполненных работах — 5 лет для гарантийного
                  обслуживания
                </li>
                <li>
                  • Файлы cookies — до 2 лет или до их удаления пользователем
                </li>
              </ul>

              <h2 className="text-2xl font-bold text-[#1B3A2B] mb-6">
                5. Ваши права
              </h2>

              <p className="text-gray-700 leading-relaxed mb-6">
                В соответствии с законодательством РФ вы имеете право:
              </p>

              <ul className="text-gray-700 space-y-2 mb-8 pl-6">
                <li>• Получать информацию о обработке ваших данных</li>
                <li>• Требовать уточнения, изменения или удаления данных</li>
                <li>• Отзывать согласие на обработку в любой момент</li>
                <li>• Ограничивать обработку персональных данных</li>
                <li>• Обращаться в контролирующие органы</li>
              </ul>

              <h2 className="text-2xl font-bold text-[#1B3A2B] mb-6">
                6. Использование cookies
              </h2>

              <p className="text-gray-700 leading-relaxed mb-6">
                Наш сайт использует файлы cookies для улучшения работы сервиса,
                анализа посещаемости и персонализации контента. Вы можете
                отключить cookies в настройках браузера, но это может ограничить
                функциональность сайта.
              </p>

              <div className="bg-[#1B3A2B]/5 p-6 rounded-lg mt-12">
                <h3 className="text-xl font-bold text-[#1B3A2B] mb-4">
                  Контактная информация
                </h3>
                <p className="text-gray-700 mb-4">
                  Если у вас есть вопросы о том, как мы обрабатываем ваши
                  персональные данные, свяжитесь с нами:
                </p>
                <div className="space-y-2">
                  <p className="text-gray-700">
                    <strong>Email:</strong>{" "}
                    <a
                      href={`mailto:${COMPANY_CONTACTS.email}`}
                      className="text-[#F2C14E] hover:underline"
                    >
                      {COMPANY_CONTACTS.email}
                    </a>
                  </p>
                  <p className="text-gray-700">
                    <strong>Телефон:</strong>{" "}
                    <a
                      href={`tel:${COMPANY_CONTACTS.phone}`}
                      className="text-[#F2C14E] hover:underline"
                    >
                      {COMPANY_CONTACTS.phone}
                    </a>
                  </p>
                </div>
              </div>

              <div className="text-center mt-8 pt-8 border-t border-gray-200">
                <p className="text-sm text-gray-500">
                  Последнее обновление:{" "}
                  {new Date().toLocaleDateString("ru-RU", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
