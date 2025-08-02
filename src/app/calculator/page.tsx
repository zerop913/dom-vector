"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calculator, CheckCircle, ArrowRight, Info } from "lucide-react";
import CalculatorSection from "@/features/calculator/CalculatorSection";
import { CALCULATOR_PAGE_INCLUDED_FEATURES } from "@/data/pages/calculatorPageData";

export default function CalculatorPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative bg-gradient-to-br from-[#1B3A2B] to-[#4E6E5D] text-white pt-32 pb-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-[#F2C14E]/10 backdrop-blur-sm rounded-full text-[#F2C14E] font-semibold text-sm tracking-wide uppercase mb-8">
              <Calculator className="w-4 h-4" />
              Калькулятор стоимости
            </div>
            <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-6">
              Рассчитайте стоимость <br />
              <span className="bg-gradient-to-r from-[#F2C14E] to-[#ffd700] bg-clip-text text-transparent">
                вашего дома
              </span>
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-12">
              Получите предварительную стоимость строительства дома с помощью
              нашего удобного калькулятора. Выберите тип дома и дополнительные
              опции для точного расчёта.
            </p>
          </div>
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

      <CalculatorSection />

      <section className="py-20 bg-[#F9F9F6]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-3 px-6 py-2 bg-[#1B3A2B] text-[#F2C14E] rounded-full font-semibold text-sm tracking-wide uppercase mb-6">
              <CheckCircle className="w-4 h-4" />
              Что включено
            </div>
            <h2 className="text-4xl md:text-5xl font-accent font-bold text-[#1B3A2B] mb-6">
              Что входит в базовую стоимость
            </h2>
            <p className="text-xl text-[#4E6E5D] max-w-3xl mx-auto">
              Подробный перечень всех работ и материалов, включённых в базовую
              стоимость строительства
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {CALCULATOR_PAGE_INCLUDED_FEATURES.map((feature, index) => (
              <motion.div
                key={feature.category}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-[#F2C14E]/10 rounded-2xl flex items-center justify-center">
                    <feature.icon className="w-8 h-8 text-[#F2C14E]" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1B3A2B]">
                    {feature.category}
                  </h3>
                </div>
                <div className="space-y-3">
                  {feature.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-[#F2C14E] flex-shrink-0" />
                      <span className="text-[#4E6E5D]">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-[#1B3A2B] to-[#4E6E5D] p-8 rounded-3xl text-white"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#F2C14E]/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Info className="w-6 h-6 text-[#F2C14E]" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-[#F2C14E]">
                  Важная информация
                </h3>
                <p className="text-white/90 text-lg leading-relaxed">
                  Окончательная стоимость может отличаться в зависимости от
                  сложности проекта, особенностей участка и индивидуальных
                  требований. Расчёт в калькуляторе носит ознакомительный
                  характер. Для получения точной стоимости рекомендуем заказать
                  персональную консультацию с выездом специалиста на объект.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    const event = new CustomEvent("openOrderModal");
                    window.dispatchEvent(event);
                  }}
                  className="mt-6 bg-[#F2C14E] text-[#1B3A2B] px-8 py-4 rounded-2xl font-bold hover:bg-[#e6b93c] transition-colors flex items-center gap-3"
                >
                  Заказать консультацию
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
