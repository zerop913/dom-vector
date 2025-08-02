"use client";

import React from "react";
import { motion } from "framer-motion";
import { SERVICES } from "@/data/business/services";
import { SERVICES_ICON_MAP } from "@/data/icons/servicesIcons";

export const ServicesSection = () => {
  return (
    <section className="py-24 bg-[#F9F9F6]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-6 py-2 bg-[#1B3A2B] text-[#F2C14E] rounded-full font-semibold text-sm tracking-wide uppercase mb-4">
            Полный спектр услуг
          </span>
          <h2 className="text-4xl md:text-5xl font-accent font-bold text-[#1B3A2B] mb-6">
            Что мы предлагаем
          </h2>
          <p className="text-xl text-[#4E6E5D] max-w-3xl mx-auto">
            От идеи до готового дома — мы обеспечиваем полный цикл строительства
            с гарантией качества
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {SERVICES.map((service, index) => {
            const IconComponent =
              SERVICES_ICON_MAP[service.icon as keyof typeof SERVICES_ICON_MAP];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="group relative"
              >
                <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 h-full relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1B3A2B] to-[#4E6E5D] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10">
                    <div className="relative mb-6">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.8 }}
                        className="w-20 h-20 bg-gradient-to-br from-[#F2C14E] to-[#e6b93c] rounded-2xl flex items-center justify-center group-hover:bg-white transition-all duration-500"
                      >
                        <IconComponent className="w-10 h-10 text-[#1B3A2B] group-hover:text-[#1B3A2B]" />
                      </motion.div>
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#F2C14E]/20 rounded-full group-hover:bg-white/20 transition-colors duration-500" />
                    </div>

                    <h3 className="text-xl font-bold text-[#1B3A2B] mb-4 group-hover:text-white transition-colors duration-500">
                      {service.title}
                    </h3>
                    <p className="text-[#4E6E5D] leading-relaxed group-hover:text-white/90 transition-colors duration-500">
                      {service.description}
                    </p>

                    <motion.div
                      initial={{ x: -10, opacity: 0 }}
                      whileHover={{ x: 0, opacity: 1 }}
                      className="absolute bottom-6 right-6 w-8 h-8 bg-[#F2C14E] rounded-full flex items-center justify-center group-hover:bg-white transition-colors duration-500"
                    >
                      <motion.div
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="w-4 h-4 border-r-2 border-b-2 border-[#1B3A2B] transform rotate-[-45deg]"
                      />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-white p-12 rounded-3xl shadow-xl"
        >
          <h3 className="text-3xl font-bold text-center text-[#1B3A2B] mb-12">
            Процесс работы
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-[#F2C14E] to-[#1B3A2B]" />

            {[
              { step: "01", title: "Консультация", desc: "Обсуждение проекта" },
              {
                step: "02",
                title: "Проектирование",
                desc: "Создание 3D модели",
              },
              {
                step: "03",
                title: "Производство",
                desc: "Изготовление модулей",
              },
              { step: "04", title: "Монтаж", desc: "Сборка на участке" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="text-center relative"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#F2C14E] to-[#e6b93c] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg relative z-10">
                  <span className="text-[#1B3A2B] font-bold text-lg">
                    {item.step}
                  </span>
                </div>
                <h4 className="font-bold text-[#1B3A2B] mb-2">{item.title}</h4>
                <p className="text-[#4E6E5D] text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
