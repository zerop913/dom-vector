"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  MapPin,
  Calendar,
  Users,
  Square,
  Award,
  ExternalLink,
} from "lucide-react";
import Image from "next/image";
import {
  PORTFOLIO_PROJECTS,
  PORTFOLIO_STATS,
  PORTFOLIO_METADATA,
  PortfolioProject,
} from "@/data/business/portfolio";
import { ProjectModal } from "@/components/modals/ProjectModal";

export default function PortfolioPage() {
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOrderClick = () => {
    const event = new CustomEvent("openOrderModal");
    window.dispatchEvent(event);
  };

  const handleProjectClick = (project: PortfolioProject) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  const completedProjects = PORTFOLIO_PROJECTS.filter(
    (p) => p.status === "completed"
  );
  const inProgressProjects = PORTFOLIO_PROJECTS.filter(
    (p) => p.status === "in-progress"
  );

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
              <Award className="w-3 h-3 sm:w-4 sm:h-4" />
              Наши работы
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight mb-4 sm:mb-6">
              {PORTFOLIO_METADATA.title.split(" ").slice(0, 1).join(" ")}
              <span className="bg-gradient-to-r from-[#F2C14E] to-[#ffd700] bg-clip-text text-transparent">
                {" " + PORTFOLIO_METADATA.title.split(" ").slice(1).join(" ")}
              </span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-8 lg:mb-12 px-4">
              {PORTFOLIO_METADATA.description}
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

      <section className="py-20 bg-[#F9F9F6]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-[#F2C14E]/10 rounded-full text-[#1B3A2B] font-semibold text-sm tracking-wide uppercase mb-6">
              <Home className="w-4 h-4" />
              Завершенные проекты
            </div>
            <h2 className="text-4xl md:text-5xl font-accent font-bold text-[#1B3A2B] mb-6">
              Наши лучшие работы
            </h2>
            <p className="text-xl text-[#4E6E5D] max-w-3xl mx-auto">
              Каждый проект уникален и создан с учетом индивидуальных пожеланий
              заказчика
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {completedProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                onClick={() => handleProjectClick(project)}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
              >
                <div className="relative h-64 bg-gradient-to-br from-[#F2C14E]/10 to-[#1B3A2B]/10 overflow-hidden">
                  <Image
                    src={project.images[0].url}
                    alt={project.images[0].alt}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Завершен
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex items-center gap-2 text-sm text-[#4E6E5D] mb-3">
                    <MapPin className="w-4 h-4" />
                    {project.location}
                  </div>

                  <h3 className="text-2xl font-bold text-[#1B3A2B] mb-3">
                    {project.title}
                  </h3>
                  <div className="text-[#F2C14E] font-semibold mb-4">
                    {project.category}
                  </div>

                  <p className="text-[#4E6E5D] mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-[#1B3A2B]">
                        {project.area}м²
                      </div>
                      <div className="text-sm text-[#4E6E5D]">Площадь</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-[#1B3A2B]">
                        {project.rooms}
                      </div>
                      <div className="text-sm text-[#4E6E5D]">Комнат</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-[#1B3A2B]">
                        {project.duration}
                      </div>
                      <div className="text-sm text-[#4E6E5D]">Дней</div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="font-semibold text-[#1B3A2B] mb-3">
                      Особенности проекта:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.features.map((feature, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-[#F2C14E]/10 text-[#1B3A2B] rounded-full text-sm"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-200">
                    <div>
                      <div className="text-sm text-[#4E6E5D]">
                        Стоимость проекта
                      </div>
                      <div className="text-2xl font-bold text-[#1B3A2B]">
                        {project.price.toLocaleString("ru-RU")} ₽
                      </div>
                    </div>
                    <div className="mt-3 text-sm text-[#F2C14E] font-medium">
                      Нажмите для подробного просмотра
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {inProgressProjects.length > 0 && (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-[#F2C14E]/10 rounded-full text-[#1B3A2B] font-semibold text-sm tracking-wide uppercase mb-6">
                <Calendar className="w-4 h-4" />
                Проекты в работе
              </div>
              <h2 className="text-4xl md:text-5xl font-accent font-bold text-[#1B3A2B] mb-6">
                Текущие проекты
              </h2>
              <p className="text-xl text-[#4E6E5D] max-w-3xl mx-auto">
                Следите за ходом строительства наших текущих проектов
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {inProgressProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  onClick={() => handleProjectClick(project)}
                  className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-[#F2C14E]/20 cursor-pointer group"
                >
                  <div className="relative h-64 bg-gradient-to-br from-[#F2C14E]/10 to-[#1B3A2B]/10 overflow-hidden">
                    <Image
                      src={project.images[0].url}
                      alt={project.images[0].alt}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute top-4 right-4 bg-[#F2C14E] text-[#1B3A2B] px-3 py-1 rounded-full text-sm font-semibold">
                      В работе
                    </div>
                  </div>

                  <div className="p-8">
                    <div className="flex items-center gap-2 text-sm text-[#4E6E5D] mb-3">
                      <MapPin className="w-4 h-4" />
                      {project.location}
                    </div>

                    <h3 className="text-2xl font-bold text-[#1B3A2B] mb-3">
                      {project.title}
                    </h3>
                    <div className="text-[#F2C14E] font-semibold mb-4">
                      {project.category}
                    </div>

                    <p className="text-[#4E6E5D] mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="mb-6">
                      <div className="flex justify-between text-sm text-[#4E6E5D] mb-2">
                        <span>Прогресс строительства</span>
                        <span>65%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-[#F2C14E] h-2 rounded-full w-[65%]"></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-[#1B3A2B]">
                          {project.area}м²
                        </div>
                        <div className="text-sm text-[#4E6E5D]">Площадь</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-[#1B3A2B]">
                          {project.rooms}
                        </div>
                        <div className="text-sm text-[#4E6E5D]">Комнат</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-[#1B3A2B]">
                          {project.duration}
                        </div>
                        <div className="text-sm text-[#4E6E5D]">Дней</div>
                      </div>
                    </div>

                    <div className="mt-4 text-center text-sm text-[#F2C14E] font-medium">
                      Нажмите для подробного просмотра
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-20 bg-gradient-to-br from-[#1B3A2B] to-[#4E6E5D] text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Хотите увидеть свой дом в нашем портфолио?
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Начните свой проект уже сегодня и станьте частью наших успешных
              историий
            </p>
            <motion.button
              onClick={handleOrderClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-[#F2C14E] to-[#e6b93c] text-[#1B3A2B] px-10 py-5 rounded-2xl font-bold text-xl shadow-2xl flex items-center gap-4 mx-auto"
            >
              Заказать свой дом
              <Home className="w-6 h-6" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}
