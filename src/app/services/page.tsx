"use client";

import React from "react";
import { motion } from "framer-motion";
import { Zap, ArrowRight, CheckCircle, Star, Wrench } from "lucide-react";
import { AnimatedSection, AnimatedGrid } from "@/components/ui/AnimatedSection";
import { COMPANY_NAME, COMPANY_CONTACTS } from "@/data/business/company";
import {
  SERVICES_PAGE_SERVICES,
  SERVICES_PAGE_ADVANTAGES,
  SERVICES_PAGE_PROCESS,
} from "@/data/pages/servicesPageData";

export default function ServicesPage() {
  const handleOrderClick = () => {
    const event = new CustomEvent("openOrderModal");
    window.dispatchEvent(event);
  };

  return (
    <div className="min-h-screen bg-white">
      <section className="relative bg-gradient-to-br from-[#1B3A2B] to-[#4E6E5D] text-white pt-32 pb-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-[#F2C14E]/10 backdrop-blur-sm rounded-full text-[#F2C14E] font-semibold text-sm tracking-wide uppercase mb-8">
              <Wrench className="w-4 h-4" />
              Наши услуги
            </div>

            <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-6">
              Полный спектр
              <span className="bg-gradient-to-r from-[#F2C14E] to-[#ffd700] bg-clip-text text-transparent">
                {" "}
                строительных{" "}
              </span>
              услуг
            </h1>

            <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-12">
              От проектирования до сдачи под ключ. Мы реализуем проекты любой
              сложности с гарантией качества
            </p>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg
            className="w-full h-20"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0,60 C400,100 800,20 1200,60 L1200,120 L0,120 Z"
              fill="white"
              opacity="1"
            />
          </svg>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-black text-[#1B3A2B] mb-6">
              Что мы строим
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Выберите подходящую услугу или закажите комплексное решение
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {SERVICES_PAGE_SERVICES.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
                >
                  <div className="bg-gradient-to-br from-[#1B3A2B] to-[#0f2219] p-8 text-white">
                    <div className="flex items-center justify-between mb-4">
                      <IconComponent className="h-12 w-12" />
                      <div className="text-right">
                        <div className="text-2xl font-bold">
                          {service.price}
                        </div>
                        <div className="text-sm opacity-90">
                          {service.duration}
                        </div>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                    <p className="opacity-90">{service.description}</p>
                  </div>

                  <div className="p-8">
                    <h4 className="font-bold text-[#1B3A2B] mb-4">
                      Включено в услугу:
                    </h4>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <motion.button
                      onClick={handleOrderClick}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-gradient-to-r from-[#1B3A2B] to-[#0f2219] text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 group-hover:from-[#F2C14E] group-hover:to-[#ffd700] group-hover:text-black"
                    >
                      Заказать услугу
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[#F9F9F6] to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-[#F2C14E]/10 rounded-full text-[#1B3A2B] font-semibold text-sm tracking-wide uppercase mb-6">
              <ArrowRight className="w-4 h-4" />
              Этапы работы
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-[#1B3A2B] mb-6">
              Как мы работаем
            </h2>
            <p className="text-xl text-[#4E6E5D] max-w-3xl mx-auto leading-relaxed">
              Прозрачный и структурированный процесс от первого звонка до сдачи
              готового объекта под ключ
            </p>
          </motion.div>

          <div className="relative max-w-6xl mx-auto">
            <div className="hidden lg:block absolute top-20 left-0 right-0 h-0.5 bg-gradient-to-r from-[#1B3A2B]/20 via-[#F2C14E]/40 to-[#1B3A2B]/20"></div>

            <div className="grid lg:grid-cols-5 gap-8 lg:gap-4">
              {SERVICES_PAGE_PROCESS.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  transition={{ duration: 0.8, delay: index * 0.15 }}
                  className="relative group"
                >
                  <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 group-hover:border-[#F2C14E]/30 group-hover:-translate-y-2 h-64 flex flex-col">
                    <div className="relative mb-4">
                      <div className="w-20 h-20 bg-gradient-to-br from-[#1B3A2B] to-[#4E6E5D] rounded-2xl flex items-center justify-center mx-auto shadow-xl group-hover:scale-110 transition-transform duration-300">
                        <span className="text-white font-black text-xl">
                          {step.step}
                        </span>
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-[#F2C14E] to-[#ffd700] rounded-full flex items-center justify-center shadow-lg">
                        <CheckCircle className="w-4 h-4 text-black" />
                      </div>
                    </div>

                    <div className="text-center flex-1 flex flex-col justify-center">
                      <h3 className="text-xl font-bold text-[#1B3A2B] mb-3 group-hover:text-[#F2C14E] transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-[#4E6E5D] leading-relaxed text-sm">
                        {step.description}
                      </p>
                    </div>

                    {index < SERVICES_PAGE_PROCESS.length - 1 && (
                      <div className="lg:hidden flex justify-center mt-4">
                        <ArrowRight className="w-6 h-6 text-[#F2C14E]" />
                      </div>
                    )}
                  </div>

                  {index < SERVICES_PAGE_PROCESS.length - 1 && (
                    <div className="hidden lg:block absolute top-20 -right-4 z-10">
                      <div className="w-8 h-8 bg-gradient-to-r from-[#F2C14E] to-[#ffd700] rounded-full flex items-center justify-center shadow-lg">
                        <ArrowRight className="w-4 h-4 text-black" />
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 1, delay: 0.8 }}
              className="text-center mt-12"
            >
              <div className="inline-flex items-center gap-4 px-8 py-4 bg-gradient-to-r from-[#1B3A2B]/10 to-[#F2C14E]/10 rounded-2xl border border-[#F2C14E]/20">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className={`w-10 h-10 rounded-full border-2 border-white shadow-lg ${
                        i === 1
                          ? "bg-[#F2C14E]"
                          : i === 2
                          ? "bg-[#1B3A2B]"
                          : "bg-[#4E6E5D]"
                      }`}
                    ></div>
                  ))}
                </div>
                <div className="text-left">
                  <div className="text-sm font-semibold text-[#1B3A2B]">
                    Профессиональная команда
                  </div>
                  <div className="text-xs text-[#4E6E5D]">
                    Более 50 специалистов готовы воплотить ваш проект
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-black text-[#1B3A2B] mb-6">
              Почему выбирают нас
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Наши преимущества, которые делают сотрудничество выгодным
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES_PAGE_ADVANTAGES.map((advantage, index) => {
              const IconComponent = advantage.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 text-center group"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-[#F2C14E] to-[#ffd700] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="h-8 w-8 text-black" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1B3A2B] mb-4 group-hover:text-[#F2C14E] transition-colors">
                    {advantage.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {advantage.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[#1B3A2B] to-[#0f2219] text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-black mb-6">
              Готовы обсудить
              <span className="block text-[#F2C14E]">ваш проект?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Оставьте заявку и получите бесплатную консультацию с расчетом
              стоимости
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={handleOrderClick}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-[#F2C14E] to-[#ffd700] text-black px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 inline-flex items-center justify-center space-x-2"
              >
                <span>Получить расчет</span>
                <ArrowRight className="h-5 w-5" />
              </motion.button>

              <motion.a
                href={`tel:${COMPANY_CONTACTS.phone}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-[#F2C14E] text-[#F2C14E] px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#F2C14E] hover:text-black transition-all duration-300 inline-flex items-center justify-center space-x-2"
              >
                <span>Позвонить сейчас</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
