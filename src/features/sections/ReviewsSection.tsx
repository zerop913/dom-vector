"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { REVIEWS } from "@/data/business/reviews";

export const ReviewsSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, rotateY: -15 },
    visible: {
      opacity: 1,
      y: 0,
      rotateY: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    },
  };

  return (
    <section className="py-24 bg-gradient-to-b from-[#F9F9F6] to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-[#1B3A2B] text-[#F2C14E] rounded-full font-semibold text-sm tracking-wide uppercase mb-6">
            <Star className="w-4 h-4 fill-current" />
            Отзывы клиентов
          </div>
          <h2 className="text-4xl md:text-5xl font-accent font-bold text-[#1B3A2B] mb-6">
            Что говорят наши клиенты
          </h2>
          <p className="text-xl text-[#4E6E5D] max-w-3xl mx-auto">
            Мы гордимся доверием наших клиентов и стремимся превосходить их
            ожидания
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16"
        >
          {REVIEWS.map((review, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{
                y: -10,
                rotateY: 5,
                transition: { duration: 0.3 },
              }}
              className="group relative"
            >
              <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 relative overflow-hidden h-full">
                <div className="absolute top-6 right-6 w-12 h-12 bg-[#F2C14E]/10 rounded-full flex items-center justify-center group-hover:bg-[#F2C14E]/20 transition-colors duration-300">
                  <Quote className="w-6 h-6 text-[#F2C14E]" />
                </div>

                <div className="flex mb-6">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.3, delay: i * 0.1 }}
                    >
                      <Star className="w-5 h-5 text-[#F2C14E] fill-current" />
                    </motion.div>
                  ))}
                </div>

                <blockquote className="text-[#4E6E5D] mb-6 text-lg leading-relaxed italic relative">
                  "{review.text}"
                </blockquote>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#1B3A2B] to-[#4E6E5D] rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-lg">
                      {review.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-[#1B3A2B] text-lg">
                      {review.name}
                    </div>
                    <div className="text-[#4E6E5D] text-sm">
                      Клиент ДомВектор
                    </div>
                  </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-br from-[#F2C14E]/5 to-[#1B3A2B]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-gradient-to-r from-[#1B3A2B] to-[#4E6E5D] p-12 rounded-3xl text-white shadow-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "150+", label: "Построенных домов", icon: "🏠" },
              { number: "15", label: "Лет на рынке", icon: "⭐" },
              { number: "98%", label: "Довольных клиентов", icon: "😊" },
              { number: "45", label: "Дней средний срок", icon: "⚡" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div className="text-6xl mb-4">{stat.icon}</div>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: false }}
                  transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                  className="text-4xl md:text-5xl font-bold text-[#F2C14E] mb-2"
                >
                  {stat.number}
                </motion.div>
                <div className="text-white/90 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
