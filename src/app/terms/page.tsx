import React from "react";
import { Scale, FileText } from "lucide-react";
import { COMPANY_NAME, COMPANY_CONTACTS } from "@/data/business/company";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#F9F9F6]">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <Scale className="h-16 w-16 text-[#1B3A2B]" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-[#1B3A2B] mb-6">
              Условия использования
            </h1>
            <div className="w-24 h-1 bg-[#F2C14E] mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Правила и условия использования сайта и заказа строительных услуг
              компании {COMPANY_NAME}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 lg:p-12">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-2xl font-bold text-[#1B3A2B] mb-6 flex items-center">
                1. Общие положения
              </h2>

              <p className="text-gray-700 leading-relaxed mb-6">
                Настоящие Условия использования регулируют использование сайта{" "}
                {COMPANY_NAME} и заказ строительных услуг. Используя наш сайт,
                вы соглашаетесь с настоящими условиями в полном объеме. Если вы
                не согласны с какими-либо пунктами, пожалуйста, не используйте
                наш сайт.
              </p>

              <h2 className="text-2xl font-bold text-[#1B3A2B] mb-6">
                2. Наши услуги
              </h2>

              <p className="text-gray-700 leading-relaxed mb-4">
                Мы предоставляем следующие строительные услуги:
              </p>

              <ul className="text-gray-700 space-y-2 mb-8 pl-6">
                <li>• Проектирование и строительство частных домов</li>
                <li>• Реконструкция и ремонт существующих зданий</li>
                <li>• Консультации по строительству и выбору материалов</li>
                <li>• Авторский надзор за строительством</li>
                <li>• Гарантийное и постгарантийное обслуживание</li>
              </ul>

              <p className="text-gray-700 leading-relaxed mb-8">
                Все услуги оказываются в соответствии с действующим
                законодательством Российской Федерации и строительными нормами и
                правилами.
              </p>

              <h2 className="text-2xl font-bold text-[#1B3A2B] mb-6">
                3. Заказ услуг
              </h2>

              <p className="text-gray-700 leading-relaxed mb-4">
                Процедура заказа услуг включает следующие этапы:
              </p>

              <ul className="text-gray-700 space-y-2 mb-8 pl-6">
                <li>• Заполнение заявки на сайте или звонок по телефону</li>
                <li>• Бесплатная консультация и выезд специалиста на объект</li>
                <li>
                  • Составление технического задания и коммерческого предложения
                </li>
                <li>• Заключение договора на выполнение работ</li>
                <li>• Внесение предоплаты согласно условиям договора</li>
                <li>• Выполнение строительных работ в установленные сроки</li>
              </ul>

              <h2 className="text-2xl font-bold text-[#1B3A2B] mb-6">
                4. Обязательства сторон
              </h2>

              <h3 className="text-xl font-semibold text-[#1B3A2B] mb-4">
                Наши обязательства:
              </h3>
              <ul className="text-gray-700 space-y-2 mb-6 pl-6">
                <li>• Качественное выполнение работ в согласованные сроки</li>
                <li>
                  • Использование сертифицированных строительных материалов
                </li>
                <li>• Соблюдение технологий и строительных норм</li>
                <li>• Предоставление гарантии на выполненные работы</li>
                <li>• Информирование клиента о ходе выполнения работ</li>
              </ul>

              <h3 className="text-xl font-semibold text-[#1B3A2B] mb-4">
                Обязательства клиента:
              </h3>
              <ul className="text-gray-700 space-y-2 mb-8 pl-6">
                <li>• Своевременная оплата согласно условиям договора</li>
                <li>
                  • Предоставление беспрепятственного доступа к объекту
                  строительства
                </li>
                <li>• Получение необходимых разрешений и согласований</li>
                <li>• Соблюдение условий договора и технического задания</li>
                <li>• Уведомление о изменениях в проекте заблаговременно</li>
              </ul>

              <h2 className="text-2xl font-bold text-[#1B3A2B] mb-6">
                5. Гарантии и ответственность
              </h2>

              <h3 className="text-xl font-semibold text-[#1B3A2B] mb-4">
                Гарантийные обязательства:
              </h3>
              <ul className="text-gray-700 space-y-2 mb-6 pl-6">
                <li>• Гарантия на строительные работы — 24 месяца</li>
                <li>• Гарантия на инженерные системы — 12 месяцев</li>
                <li>• Гарантия на отделочные работы — 12 месяцев</li>
                <li>
                  • Бесплатное устранение выявленных дефектов в гарантийный
                  период
                </li>
              </ul>

              <h3 className="text-xl font-semibold text-[#1B3A2B] mb-4">
                Ограничения ответственности:
              </h3>
              <ul className="text-gray-700 space-y-2 mb-8 pl-6">
                <li>
                  • Не несем ответственность за форс-мажорные обстоятельства
                </li>
                <li>
                  • Ответственность ограничена суммой заключенного договора
                </li>
                <li>
                  • Не отвечаем за дефекты, вызванные нарушением условий
                  эксплуатации
                </li>
                <li>• Не несем ответственность за скрытые дефекты участка</li>
              </ul>

              <h2 className="text-2xl font-bold text-[#1B3A2B] mb-6">
                6. Ограничения использования сайта
              </h2>

              <p className="text-gray-700 leading-relaxed mb-4">
                При использовании нашего сайта запрещается:
              </p>

              <ul className="text-gray-700 space-y-2 mb-8 pl-6">
                <li>• Размещение ложной или недостоверной информации</li>
                <li>• Попытки несанкционированного доступа к системе</li>
                <li>
                  • Использование автоматизированных средств для сбора данных
                </li>
                <li>• Нарушение авторских прав на контент сайта</li>
                <li>• Размещение вредоносного программного обеспечения</li>
              </ul>

              <h2 className="text-2xl font-bold text-[#1B3A2B] mb-6">
                7. Изменение условий
              </h2>

              <p className="text-gray-700 leading-relaxed mb-8">
                Мы оставляем за собой право изменять настоящие условия
                использования без предварительного уведомления. Актуальная
                версия условий всегда доступна на нашем сайте. Продолжение
                использования сайта после внесения изменений означает ваше
                согласие с новыми условиями.
              </p>

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 mb-8">
                <h3 className="text-lg font-semibold text-amber-800 mb-3">
                  Важное уведомление
                </h3>
                <p className="text-amber-700 leading-relaxed">
                  Все спорные вопросы решаются путем переговоров. В случае
                  невозможности достижения соглашения, споры рассматриваются в
                  судебном порядке в соответствии с законодательством Российской
                  Федерации.
                </p>
              </div>

              <div className="bg-[#1B3A2B]/5 p-6 rounded-lg mt-12">
                <h3 className="text-xl font-bold text-[#1B3A2B] mb-4">
                  Контактная информация
                </h3>
                <p className="text-gray-700 mb-4">
                  Если у вас есть вопросы по условиям использования или заказу
                  услуг, мы готовы предоставить подробную консультацию:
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
                  Условия действуют с{" "}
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
