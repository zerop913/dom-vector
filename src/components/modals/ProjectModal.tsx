"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  MapPin,
  Calendar,
  Users,
  Square,
  Clock,
  Star,
  ExternalLink,
} from "lucide-react";
import Image from "next/image";
import { PortfolioProject } from "@/data/business/portfolio";

interface ProjectModalProps {
  project: PortfolioProject | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  isOpen,
  onClose,
}) => {
  if (!project) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 p-4 overflow-y-auto"
          onClick={handleBackdropClick}
        >
          <div className="min-h-full flex items-start justify-center py-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-3xl max-w-6xl w-full shadow-2xl relative overflow-hidden"
            >
              <button
                onClick={onClose}
                className="absolute top-2 right-2 sm:top-4 sm:right-4 z-20 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
              </button>

              <div className="flex flex-col lg:flex-row">
                <div className="lg:w-1/2 relative bg-gray-50 flex items-center justify-center p-4 sm:p-6 rounded-l-3xl">
                  <div className="absolute top-4 left-4 z-10">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold shadow-lg ${
                        project.status === "completed"
                          ? "bg-green-500 text-white"
                          : "bg-[#F2C14E] text-[#1B3A2B]"
                      }`}
                    >
                      {project.status === "completed" ? "Завершен" : "В работе"}
                    </span>
                  </div>

                  <Image
                    src={project.images[0].url}
                    alt={project.images[0].alt}
                    width={600}
                    height={600}
                    className="rounded-xl shadow-lg object-cover"
                    sizes="600px"
                  />
                </div>

                <div className="lg:w-1/2 flex flex-col max-h-[80vh] lg:max-h-none">
                  <div className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
                    <div className="mb-4 sm:mb-6">
                      <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#1B3A2B] mb-2">
                        {project.title}
                      </h2>
                      <p className="text-[#F2C14E] font-semibold text-base sm:text-lg lg:text-xl">
                        {project.category}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                        {project.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                        {project.year}
                      </div>
                    </div>

                    <p className="text-gray-700 leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base lg:text-lg">
                      {project.description}
                    </p>

                    <div className="grid grid-cols-2 gap-2 sm:gap-4 mb-6 sm:mb-8">
                      <div className="text-center p-2 sm:p-4 bg-gray-50 rounded-xl">
                        <Square className="w-4 h-4 sm:w-6 sm:h-6 text-[#F2C14E] mx-auto mb-1 sm:mb-2" />
                        <div className="text-base sm:text-xl font-bold text-[#1B3A2B]">
                          {project.area}м²
                        </div>
                        <div className="text-xs sm:text-sm text-gray-500">
                          Площадь
                        </div>
                      </div>

                      <div className="text-center p-2 sm:p-4 bg-gray-50 rounded-xl">
                        <Users className="w-4 h-4 sm:w-6 sm:h-6 text-[#F2C14E] mx-auto mb-1 sm:mb-2" />
                        <div className="text-base sm:text-xl font-bold text-[#1B3A2B]">
                          {project.rooms}
                        </div>
                        <div className="text-xs sm:text-sm text-gray-500">
                          Комнат
                        </div>
                      </div>

                      <div className="text-center p-2 sm:p-4 bg-gray-50 rounded-xl">
                        <Clock className="w-4 h-4 sm:w-6 sm:h-6 text-[#F2C14E] mx-auto mb-1 sm:mb-2" />
                        <div className="text-base sm:text-xl font-bold text-[#1B3A2B]">
                          {project.duration}
                        </div>
                        <div className="text-xs sm:text-sm text-gray-500">
                          Дней
                        </div>
                      </div>

                      <div className="text-center p-2 sm:p-4 bg-gray-50 rounded-xl">
                        <Star className="w-4 h-4 sm:w-6 sm:h-6 text-[#F2C14E] mx-auto mb-1 sm:mb-2" />
                        <div className="text-base sm:text-xl font-bold text-[#1B3A2B]">
                          5.0
                        </div>
                        <div className="text-xs sm:text-sm text-gray-500">
                          Рейтинг
                        </div>
                      </div>
                    </div>

                    <div className="mb-6 sm:mb-8">
                      <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-[#1B3A2B] mb-3 sm:mb-4">
                        Особенности проекта
                      </h3>
                      <div className="space-y-2 sm:space-y-3">
                        {project.features.map((feature, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 sm:gap-3"
                          >
                            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#F2C14E] rounded-full flex-shrink-0"></div>
                            <span className="text-gray-600 text-sm sm:text-base">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-3 sm:p-4 lg:p-6 bg-gray-50 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs sm:text-sm text-gray-500 mb-1">
                          Стоимость проекта
                        </div>
                        <div className="text-lg sm:text-xl lg:text-2xl font-bold text-[#1B3A2B]">
                          {project.price.toLocaleString("ru-RU")} ₽
                        </div>
                      </div>
                      <div className="flex gap-2 sm:gap-3">
                        <button className="px-2 sm:px-4 py-1.5 sm:py-2 border border-[#F2C14E] text-[#F2C14E] rounded-lg hover:bg-[#F2C14E]/5 transition-colors text-xs sm:text-sm font-medium">
                          Подробнее
                        </button>
                        <button
                          onClick={() => {
                            const event = new CustomEvent("openOrderModal");
                            window.dispatchEvent(event);
                            onClose();
                          }}
                          className="px-3 sm:px-6 py-1.5 sm:py-2 bg-[#F2C14E] text-[#1B3A2B] rounded-lg hover:bg-[#E6B143] transition-colors text-xs sm:text-sm font-semibold"
                        >
                          Заказать
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
