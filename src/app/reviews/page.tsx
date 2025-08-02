"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Star,
  Quote,
  Zap,
  ArrowRight,
  CheckCircle,
  Calendar,
  MapPin,
  MessageSquare,
} from "lucide-react";
import { COMPANY_NAME, COMPANY_CONTACTS } from "@/data/business/company";
import {
  REVIEWS_PAGE_REVIEWS,
  REVIEWS_PAGE_STATS,
} from "@/data/pages/reviewsPageData";

export default function ReviewsPage() {
  const handleOrderClick = () => {
    const event = new CustomEvent("openOrderModal");
    window.dispatchEvent(event);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? "text-yellow-500 fill-current" : "text-gray-300"
        }`}
      />
    ));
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
              <MessageSquare className="w-4 h-4" />
              Отзывы клиентов
            </div>

            <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-6">
              Что говорят
              <span className="bg-gradient-to-r from-[#F2C14E] to-[#ffd700] bg-clip-text text-transparent">
                {" "}
                наши клиенты
              </span>
            </h1>

            <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-12">
              Более 500 семей уже построили дом своей мечты вместе с нами.
              Читайте честные отзывы наших клиентов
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
              Отзывы наших клиентов
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Читайте реальные истории людей, которые доверили нам строительство
              своего дома
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {REVIEWS_PAGE_REVIEWS.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group border border-gray-100"
              >
                <div className="bg-gradient-to-br from-[#1B3A2B] to-[#0f2219] p-6 text-white">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-[#F2C14E]/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-[#F2C14E]/30">
                        <span className="font-bold text-lg text-[#F2C14E]">
                          {review.avatar}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{review.name}</h3>
                        <div className="flex items-center space-x-2 text-sm opacity-90">
                          <MapPin className="h-3 w-3" />
                          <span>{review.location}</span>
                        </div>
                      </div>
                    </div>
                    <Quote className="h-8 w-8 opacity-50" />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex space-x-1">
                      {renderStars(review.rating)}
                    </div>
                    <div className="flex items-center space-x-1 text-sm opacity-90">
                      <Calendar className="h-3 w-3" />
                      <span>{review.date}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="text-sm font-semibold text-[#F2C14E] mb-3 uppercase tracking-wide">
                    {review.project}
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    "{review.text}"
                  </p>

                  <div className="flex items-center space-x-2 text-green-600">
                    <CheckCircle className="h-4 w-4" />
                    <span className="text-sm font-semibold">
                      Проект завершен
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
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
              Станьте нашим следующим
              <span className="block text-[#F2C14E]">довольным клиентом</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Присоединяйтесь к сотням семей, которые уже живут в домах своей
              мечты
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={handleOrderClick}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-[#F2C14E] to-[#ffd700] text-black px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 inline-flex items-center justify-center space-x-2"
              >
                <span>Начать строительство</span>
                <ArrowRight className="h-5 w-5" />
              </motion.button>

              <motion.a
                href={`tel:${COMPANY_CONTACTS.phone}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-[#F2C14E] text-[#F2C14E] px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#F2C14E] hover:text-black transition-all duration-300 inline-flex items-center justify-center space-x-2"
              >
                <span>Задать вопросы</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
