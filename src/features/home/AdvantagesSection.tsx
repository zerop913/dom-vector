"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield } from "lucide-react";
import { ADVANTAGES } from "@/data/business/advantages";
import { ADVANTAGES_ICON_MAP } from "@/data/icons/advantagesIcons";

export const AdvantagesSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    },
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 xl:py-24 bg-gradient-to-b from-white to-[#F9F9F6]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block px-6 py-2 bg-[#1B3A2B] text-[#F2C14E] rounded-full font-semibold text-sm tracking-wide uppercase mb-6">
            Наши преимущества
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-accent font-bold text-[#1B3A2B] mb-4 sm:mb-6">
            Почему выбирают нас
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-[#4E6E5D] max-w-3xl mx-auto px-4">
            Мы предлагаем комплексные решения для строительства переносных домов
            с гарантией качества
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8"
        >
          {ADVANTAGES.map((advantage, index) => {
            const IconComponent =
              ADVANTAGES_ICON_MAP[index as keyof typeof ADVANTAGES_ICON_MAP];
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3 },
                }}
                className="group relative"
              >
                <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 h-full">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-[#F2C14E] to-[#e6b93c] rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-[#1B3A2B]" />
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#1B3A2B] mb-3 sm:mb-4 group-hover:text-[#4E6E5D] transition-colors">
                    {advantage.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4E6E5D] leading-relaxed">
                    {advantage.description}
                  </p>

                  <div className="absolute top-4 sm:top-6 right-4 sm:right-6 w-8 h-8 sm:w-12 sm:h-12 bg-[#F2C14E]/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12 sm:mt-16"
        >
          <div className="inline-flex items-center gap-3 sm:gap-4 bg-[#1B3A2B] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl">
            <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-[#F2C14E]" />
            <span className="font-semibold text-sm sm:text-base">
              Гарантия 5 лет на все работы
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
