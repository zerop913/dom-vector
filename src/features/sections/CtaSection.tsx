"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Phone, Mail } from "lucide-react";
import { downloadCatalogAsExcel } from "@/utils/catalogDownload";

export const CtaSection = () => {
  const handleOrderClick = () => {
    const event = new CustomEvent("openOrderModal");
    window.dispatchEvent(event);
  };

  const handleDownloadCatalog = () => {
    downloadCatalogAsExcel();
  };

  return (
    <section className="py-24 bg-gradient-to-br from-[#1B3A2B] via-[#2A5A3F] to-[#4E6E5D] text-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block px-6 py-2 bg-[#F2C14E]/20 rounded-full text-[#F2C14E] font-semibold text-sm tracking-wide uppercase mb-6 backdrop-blur-sm border border-[#F2C14E]/30"
          >
            Начните свой проект сегодня
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-4xl md:text-6xl font-accent font-bold mb-6 leading-tight"
          >
            Готовы начать
            <span className="bg-gradient-to-r from-[#F2C14E] to-[#e6b93c] bg-clip-text text-transparent">
              {" "}
              строительство?
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl mb-12 opacity-90 max-w-3xl mx-auto leading-relaxed"
          >
            Свяжитесь с нами прямо сейчас и получите персональную консультацию
            по вашему проекту. Мы поможем воплотить ваши мечты в реальность!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col lg:flex-row gap-6 justify-center items-center mb-16"
          >
            <motion.button
              onClick={handleOrderClick}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 25px 50px rgba(242, 193, 78, 0.4)",
              }}
              whileTap={{ scale: 0.95 }}
              className="group bg-gradient-to-r from-[#F2C14E] to-[#e6b93c] text-[#1B3A2B] px-10 py-5 rounded-2xl font-bold text-xl shadow-2xl flex items-center gap-4 transition-all duration-300"
            >
              Заказать проект
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
            </motion.button>

            <motion.button
              onClick={handleDownloadCatalog}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-4 bg-white/10 backdrop-blur-sm border-2 border-white/20 text-white px-10 py-5 rounded-2xl font-bold text-xl shadow-2xl transition-all duration-300"
            >
              Скачать каталог
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
        >
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/20 text-center hover:bg-white/20 transition-all duration-300"
          >
            <div className="w-16 h-16 bg-[#F2C14E] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-[#1B3A2B]" />
            </div>
            <h3 className="text-xl font-bold mb-2">Позвоните нам</h3>
            <p className="text-white/80 mb-4">
              Получите консультацию прямо сейчас
            </p>
            <a
              href="tel:+79001234567"
              className="text-[#F2C14E] font-bold text-lg hover:text-white transition-colors"
            >
              +7 (900) 123-45-67
            </a>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/20 text-center hover:bg-white/20 transition-all duration-300"
          >
            <div className="w-16 h-16 bg-[#F2C14E] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-[#1B3A2B]" />
            </div>
            <h3 className="text-xl font-bold mb-2">Напишите нам</h3>
            <p className="text-white/80 mb-4">
              Отправьте запрос на электронную почту
            </p>
            <a
              href="mailto:info@domvector.ru"
              className="text-[#F2C14E] font-bold text-lg hover:text-white transition-colors"
            >
              info@domvector.ru
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-4 bg-[#F2C14E] text-[#1B3A2B] px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl">
            <div className="w-8 h-8 bg-[#1B3A2B] rounded-full flex items-center justify-center">
              <span className="text-[#F2C14E] text-xl">✓</span>
            </div>
            Гарантия 5 лет на все работы
          </div>
        </motion.div>
      </div>
    </section>
  );
};
