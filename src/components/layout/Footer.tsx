"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, ArrowUp, Send, Users, Radio } from "lucide-react";
import Link from "next/link";
import { FOOTER_LINKS } from "@/data/ui/footerLinks";
import { COMPANY_CONTACTS } from "@/data/business/company";
import { Logo } from "@/assets/Logo";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-[#1B3A2B] via-[#1B3A2B] to-[#0f2219] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] repeat"></div>
      </div>

      <div className="relative z-10 py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-4 sm:space-y-6 sm:col-span-2 lg:col-span-1"
            >
              <div className="flex items-center space-x-3">
                <Logo size={40} />
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold">ДомВектор</h3>
                  <p className="text-[#F2C14E] text-sm font-medium">
                    Строим будущее
                  </p>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                Профессиональное строительство домов с использованием
                современных технологий и материалов премиум-класса.
              </p>
              <div className="flex space-x-3 sm:space-x-4">
                <motion.div
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-8 h-8 sm:w-10 sm:h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer hover:bg-[#0088cc]/20 transition-colors group"
                >
                  <Send className="w-4 h-4 sm:w-5 sm:h-5 text-white/80 group-hover:text-[#0088cc] transition-colors" />
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-8 h-8 sm:w-10 sm:h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer hover:bg-[#4C75A3]/20 transition-colors group"
                >
                  <Users className="w-4 h-4 sm:w-5 sm:h-5 text-white/80 group-hover:text-[#4C75A3] transition-colors" />
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-8 h-8 sm:w-10 sm:h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer hover:bg-[#FFCC00]/20 transition-colors group"
                >
                  <Radio className="w-4 h-4 sm:w-5 sm:h-5 text-white/80 group-hover:text-[#FFCC00] transition-colors" />
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4 sm:space-y-6"
            >
              <h4 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">
                Быстрые ссылки
              </h4>
              <nav className="space-y-2 sm:space-y-3">
                {FOOTER_LINKS.map((link, index) => (
                  <motion.div
                    key={link.href}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Link
                      href={link.href}
                      className="block text-gray-300 hover:text-[#F2C14E] transition-colors duration-300 group text-sm sm:text-base"
                    >
                      <span className="flex items-center space-x-2">
                        <span>→</span>
                        <span>{link.title}</span>
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 sm:space-y-6"
            >
              <h4 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">
                Контакты
              </h4>
              <div className="space-y-4">
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center space-x-3 text-gray-300"
                >
                  <Phone className="h-5 w-5 text-[#F2C14E] flex-shrink-0" />
                  <a
                    href={`tel:${COMPANY_CONTACTS.phone}`}
                    className="hover:text-white transition-colors pt-2"
                  >
                    {COMPANY_CONTACTS.phone}
                  </a>
                </motion.div>

                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center space-x-3 text-gray-300"
                >
                  <Mail className="h-5 w-5 text-[#F2C14E] flex-shrink-0" />
                  <a
                    href={`mailto:${COMPANY_CONTACTS.email}`}
                    className="hover:text-white transition-colors pt-2"
                  >
                    {COMPANY_CONTACTS.email}
                  </a>
                </motion.div>

                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center space-x-3 text-gray-300"
                >
                  <MapPin className="h-5 w-5 text-[#F2C14E] flex-shrink-0" />
                  <span>{COMPANY_CONTACTS.address}</span>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-6"
            >
              <h4 className="text-xl font-semibold mb-6">Время работы</h4>
              <div className="space-y-3 text-gray-300">
                <div className="flex justify-between">
                  <span>Пн - Пт:</span>
                  <span className="text-white">9:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Суббота:</span>
                  <span className="text-white">10:00 - 16:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Воскресенье:</span>
                  <span className="text-[#F2C14E]">Выходной</span>
                </div>
              </div>

              <div className="flex justify-end">
                <motion.button
                  onClick={scrollToTop}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-6 bg-[#F2C14E] text-[#1B3A2B] p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <ArrowUp className="h-5 w-5" />
                </motion.button>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 pt-8 border-t border-white/10"
          >
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <div className="text-gray-400 text-sm">
                © {currentYear} ДомВектор. Все права защищены.
              </div>
              <div className="flex space-x-6 text-sm text-gray-400">
                <Link
                  href="/privacy"
                  className="hover:text-[#F2C14E] transition-colors"
                >
                  Политика конфиденциальности
                </Link>
                <Link
                  href="/terms"
                  className="hover:text-[#F2C14E] transition-colors"
                >
                  Условия использования
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};
