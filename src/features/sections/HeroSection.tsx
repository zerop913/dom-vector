"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Play,
  Building2,
  Award,
  Clock,
  Star,
  Zap,
  Target,
  Eye,
} from "lucide-react";
import {
  COMPANY_NAME,
  COMPANY_TAGLINE,
  COMPANY_DESCRIPTION,
} from "@/data/business/company";
import Image from "next/image";
import { useRouter } from "next/navigation";

export const HeroSection = () => {
  const router = useRouter();

  const handleOrderClick = () => {
    const event = new CustomEvent("openOrderModal");
    window.dispatchEvent(event);
  };

  const handlePortfolioClick = () => {
    router.push("/portfolio");
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#0a0f0d] via-[#1B3A2B] to-[#0d2818]"
    >
      <motion.div
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B3A2B]/50 via-transparent to-[#0a0f0d]/30"></div>
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 min-h-screen flex items-center py-20 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-16 items-start lg:items-center w-full">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="text-white space-y-6 lg:space-y-8 text-center lg:text-left order-1 lg:order-1"
          >
            <motion.div
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#F2C14E]/20 to-[#F2C14E]/5 border border-[#F2C14E]/30 rounded-full px-4 sm:px-6 py-2 sm:py-3 backdrop-blur-sm"
            >
              <Zap className="h-3 w-3 sm:h-4 sm:w-4 text-[#F2C14E]" />
              <span className="text-[#F2C14E] font-semibold text-xs sm:text-sm">
                ИННОВАЦИОННОЕ СТРОИТЕЛЬСТВО
              </span>
              <Star className="h-3 w-3 sm:h-4 sm:w-4 text-[#F2C14E]" />
            </motion.div>

            <div className="space-y-3 sm:space-y-4">
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-none"
              >
                <span className="block text-white">СТРОИМ</span>
                <span className="block bg-gradient-to-r from-[#F2C14E] via-[#ffd700] to-[#F2C14E] bg-clip-text text-transparent">
                  БУДУЩЕЕ
                </span>
                <span className="block text-white/90">СЕГОДНЯ</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex items-center justify-center lg:justify-start space-x-3 sm:space-x-4"
              >
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                  className="h-0.5 sm:h-1 w-12 sm:w-16 lg:w-20 bg-gradient-to-r from-[#F2C14E] to-transparent origin-left"
                ></motion.div>
                <span className="text-lg sm:text-xl lg:text-2xl font-bold text-[#F2C14E] tracking-widest">
                  {COMPANY_NAME}
                </span>
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                  className="h-0.5 sm:h-1 w-12 sm:w-16 lg:w-20 bg-gradient-to-l from-[#F2C14E] to-transparent origin-right"
                ></motion.div>
              </motion.div>
            </div>

            <motion.p
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.6 }}
              className="text-lg sm:text-xl text-gray-300 leading-relaxed max-w-lg mx-auto lg:mx-0"
            >
              Революционные технологии строительства. Уникальные архитектурные
              решения. Дома, которые опережают время.
            </motion.p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.7 }}
              className="space-y-4 sm:space-y-6"
            >
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                <motion.button
                  whileHover={{
                    scale: 1.05,
                    y: -2,
                    skewX: 0,
                  }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ skewX: -10 }}
                  animate={{ skewX: -10 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  }}
                  onClick={handleOrderClick}
                  className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-[#F2C14E] to-[#ffd700] text-black font-bold rounded-none shadow-2xl hover:shadow-[#F2C14E]/50 text-sm sm:text-base"
                >
                  <div className="flex items-center justify-center space-x-2 transform skew-x-[10deg] group-hover:skew-x-0 transition-transform duration-300">
                    <span className="hidden sm:inline">ЗАКАЗАТЬ ДОМ МЕЧТЫ</span>
                    <span className="sm:hidden">ЗАКАЗАТЬ ДОМ</span>
                    <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </motion.button>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={handlePortfolioClick}
                  className="group px-6 sm:px-8 py-3 sm:py-4 border-2 border-[#F2C14E] text-[#F2C14E] font-bold hover:bg-[#F2C14E] hover:text-black transition-all duration-300 relative overflow-hidden text-sm sm:text-base"
                >
                  <span className="flex items-center justify-center space-x-2 relative z-10">
                    <Eye className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="hidden sm:inline">СМОТРЕТЬ ПОРТФОЛИО</span>
                    <span className="sm:hidden">ПОРТФОЛИО</span>
                  </span>
                  <div className="absolute inset-0 bg-[#F2C14E] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
                </motion.button>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            className="relative order-2 lg:order-2"
          >
            <div className="relative group">
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                className="absolute -inset-2 sm:-inset-4 bg-gradient-to-r from-[#F2C14E]/20 via-[#F2C14E]/10 to-[#F2C14E]/20 rounded-2xl sm:rounded-3xl blur-lg"
              ></motion.div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
                className="relative bg-white/5 backdrop-blur-sm rounded-xl sm:rounded-2xl overflow-hidden border border-[#F2C14E]/20 shadow-2xl"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src="/main-image.png"
                    alt="Современный дом от StroyBase"
                    width={600}
                    height={400}
                    className="w-full h-[250px] sm:h-[350px] lg:h-[450px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.6 }}
                    className="absolute top-2 right-2 sm:top-4 sm:right-4 w-8 h-8 sm:w-16 sm:h-16 border-t-2 border-r-2 border-[#F2C14E]/60 rounded-tr-lg"
                  ></motion.div>
                </div>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.7 }}
                  className="bg-gradient-to-r from-black/80 via-[#1B3A2B]/90 to-black/80 backdrop-blur-sm p-3 sm:p-6 border-t border-[#F2C14E]/20"
                >
                  <div className="grid grid-cols-3 gap-2 sm:gap-6">
                    <div className="flex flex-col sm:flex-row items-center sm:space-x-3 group cursor-pointer">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.2 }}
                        className="w-8 h-8 sm:w-14 sm:h-14 bg-gradient-to-br from-[#F2C14E]/30 to-[#F2C14E]/10 border-2 border-[#F2C14E]/50 rounded-lg sm:rounded-xl flex items-center justify-center group-hover:border-[#F2C14E] transition-all duration-300 group-hover:scale-110 mb-1 sm:mb-0"
                      >
                        <Building2 className="h-4 w-4 sm:h-7 sm:w-7 text-[#F2C14E]" />
                      </motion.div>
                      <div className="text-center sm:text-left">
                        <div className="text-lg sm:text-3xl font-black text-white group-hover:text-[#F2C14E] transition-colors">
                          500+
                        </div>
                        <div className="text-[10px] sm:text-xs text-gray-300 uppercase tracking-wider font-semibold">
                          Проектов
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center sm:space-x-3 group cursor-pointer">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.2 }}
                        className="w-8 h-8 sm:w-14 sm:h-14 bg-gradient-to-br from-[#F2C14E]/30 to-[#F2C14E]/10 border-2 border-[#F2C14E]/50 rounded-lg sm:rounded-xl flex items-center justify-center group-hover:border-[#F2C14E] transition-all duration-300 group-hover:scale-110 mb-1 sm:mb-0"
                      >
                        <Award className="h-4 w-4 sm:h-7 sm:w-7 text-[#F2C14E]" />
                      </motion.div>
                      <div className="text-center sm:text-left">
                        <div className="text-lg sm:text-3xl font-black text-white group-hover:text-[#F2C14E] transition-colors">
                          15
                        </div>
                        <div className="text-[10px] sm:text-xs text-gray-300 uppercase tracking-wider font-semibold">
                          Лет опыта
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center sm:space-x-3 group cursor-pointer">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.2 }}
                        className="w-8 h-8 sm:w-14 sm:h-14 bg-gradient-to-br from-[#F2C14E]/30 to-[#F2C14E]/10 border-2 border-[#F2C14E]/50 rounded-lg sm:rounded-xl flex items-center justify-center group-hover:border-[#F2C14E] transition-all duration-300 group-hover:scale-110 mb-1 sm:mb-0"
                      >
                        <Target className="h-4 w-4 sm:h-7 sm:w-7 text-[#F2C14E]" />
                      </motion.div>
                      <div className="text-center sm:text-left">
                        <div className="text-lg sm:text-3xl font-black text-white group-hover:text-[#F2C14E] transition-colors">
                          100%
                        </div>
                        <div className="text-[10px] sm:text-xs text-gray-300 uppercase tracking-wider font-semibold">
                          Качество
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.8, ease: "backOut" }}
                className="absolute -top-3 -right-3 sm:-top-6 sm:-right-6 w-16 h-16 sm:w-24 sm:h-24 bg-gradient-to-br from-[#F2C14E] via-[#ffd700] to-[#F2C14E] rounded-full flex items-center justify-center shadow-xl"
              >
                <div className="text-center">
                  <div className="text-sm sm:text-lg font-bold text-black">
                    №1
                  </div>
                  <div className="text-[10px] sm:text-xs text-black/80">
                    Выбор
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};
