"use client";

import React from "react";
import type { Metadata } from "next";
import { motion } from "framer-motion";
import { Building, Clock, Zap, ArrowRight, Shield } from "lucide-react";
import { AnimatedSection, AnimatedGrid } from "@/components/ui/AnimatedSection";
import {
  COMPANY_NAME,
  COMPANY_DESCRIPTION,
  COMPANY_CONTACTS,
} from "@/data/business/company";
import { ABOUT_PRINCIPLES, ABOUT_STATS } from "@/data/pages/aboutData";

export default function AboutPage() {
  const handleOrderClick = () => {
    const event = new CustomEvent("openOrderModal");
    window.dispatchEvent(event);
  };

  return (
    <div className="min-h-screen bg-white">
      <section className="relative bg-gradient-to-br from-[#1B3A2B] to-[#4E6E5D] text-white pt-24 sm:pt-28 lg:pt-32 pb-16 lg:pb-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 bg-[#F2C14E]/10 backdrop-blur-sm rounded-full text-[#F2C14E] font-semibold text-xs sm:text-sm tracking-wide uppercase mb-6 sm:mb-8">
              <Building className="w-3 h-3 sm:w-4 sm:h-4" />О компании
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight mb-4 sm:mb-6">
              Мы строим
              <span className="bg-gradient-to-r from-[#F2C14E] to-[#ffd700] bg-clip-text text-transparent">
                {" "}
                будущее{" "}
              </span>
              вместе с вами
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-8 lg:mb-12 px-4">
              {COMPANY_NAME} — это команда профессионалов, которая превращает
              мечты о идеальном доме в реальность уже более 15 лет
            </p>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg
            className="w-full h-12 sm:h-16 lg:h-20"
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
          <AnimatedSection direction="up" className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-black text-[#1B3A2B] mb-6">
              Наши достижения
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Цифры, которые говорят о нашем профессионализме
            </p>
          </AnimatedSection>

          <AnimatedGrid
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
            staggerDelay={0.1}
          >
            {ABOUT_STATS.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#1B3A2B] to-[#0f2219] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="h-8 w-8 text-[#F2C14E]" />
                  </div>
                  <div className="text-4xl font-black text-[#1B3A2B] mb-2 group-hover:text-[#F2C14E] transition-colors">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-semibold">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </AnimatedGrid>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left" duration={0.8}>
              <h2 className="text-4xl lg:text-5xl font-black text-[#1B3A2B] mb-6">
                Наша история началась с мечты
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Компания {COMPANY_NAME} была основана группой архитекторов и
                строителей, объединенных общей идеей — создавать дома, которые
                станут настоящими семейными гнездами.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                За годы работы мы построили сотни домов, каждый из которых
                уникален и отражает характер своих владельцев. Наш опыт,
                профессионализм и внимание к деталям позволяют нам воплощать
                самые смелые архитектурные решения.
              </p>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-[#F2C14E] rounded-full flex items-center justify-center">
                    <span className="text-black font-bold text-sm">✓</span>
                  </div>
                  <span className="text-gray-700 font-semibold">
                    Собственное производство материалов
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-[#F2C14E] rounded-full flex items-center justify-center">
                    <span className="text-black font-bold text-sm">✓</span>
                  </div>
                  <span className="text-gray-700 font-semibold">
                    Команда сертифицированных специалистов
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-[#F2C14E] rounded-full flex items-center justify-center">
                    <span className="text-black font-bold text-sm">✓</span>
                  </div>
                  <span className="text-gray-700 font-semibold">
                    Гарантия на все виды работ до 15 лет
                  </span>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection
              direction="right"
              duration={0.8}
              className="relative"
            >
              <div className="bg-gradient-to-br from-[#1B3A2B] to-[#0f2219] rounded-3xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6 text-[#F2C14E]">
                  Наша миссия
                </h3>
                <p className="text-lg leading-relaxed mb-6">
                  Создавать комфортные, энергоэффективные и экологичные дома,
                  которые будут служить семьям многие поколения.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                    <Clock className="h-8 w-8 text-[#F2C14E] mx-auto mb-2" />
                    <div className="text-2xl font-bold mb-1">45</div>
                    <div className="text-sm text-gray-300">
                      Дней на строительство
                    </div>
                  </div>
                  <div className="text-center p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                    <Shield className="h-8 w-8 text-[#F2C14E] mx-auto mb-2" />
                    <div className="text-2xl font-bold mb-1">15</div>
                    <div className="text-sm text-gray-300">Лет гарантии</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-black text-[#1B3A2B] mb-6">
              Наши принципы
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ценности, которые определяют наш подход к каждому проекту
            </p>
          </AnimatedSection>

          <AnimatedGrid
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            staggerDelay={0.1}
          >
            {ABOUT_PRINCIPLES.map((principle, index) => {
              const IconComponent = principle.icon;
              return (
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 text-center group">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#F2C14E] to-[#ffd700] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="h-8 w-8 text-black" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1B3A2B] mb-4 group-hover:text-[#F2C14E] transition-colors">
                    {principle.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              );
            })}
          </AnimatedGrid>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[#1B3A2B] to-[#0f2219] text-white">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection>
            <h2 className="text-4xl lg:text-5xl font-black mb-6">
              Готовы начать строительство
              <span className="block text-[#F2C14E]">дома мечты?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Свяжитесь с нами для бесплатной консультации и расчета стоимости
              вашего проекта
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={handleOrderClick}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-[#F2C14E] to-[#ffd700] text-black px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 inline-flex items-center justify-center space-x-2"
              >
                <span>Заказать консультацию</span>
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
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
