"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Send,
  CheckCircle,
  User,
  Phone,
  Mail,
  Home,
  MessageSquare,
} from "lucide-react";

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OrderModal = ({ isOpen, onClose }: OrderModalProps) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    houseType: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      formData.name &&
      formData.phone &&
      formData.email &&
      formData.houseType
    ) {
      setIsLoading(true);

      await new Promise((resolve) => setTimeout(resolve, 2000));

      setIsLoading(false);
      setIsSubmitted(true);

      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: "",
          phone: "",
          email: "",
          houseType: "",
          message: "",
        });
        onClose();
      }, 3000);
    }
  };

  const isFormValid =
    formData.name && formData.phone && formData.email && formData.houseType;

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 50 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring" as const, duration: 0.5 },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: 50,
      transition: { duration: 0.3 },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 overflow-y-auto"
          onClick={onClose}
        >
          <div className="min-h-full flex items-center justify-center p-4 py-8">
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-white rounded-2xl sm:rounded-3xl max-w-4xl w-full max-h-[90vh] shadow-2xl overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-gradient-to-r from-[#1B3A2B] to-[#4E6E5D] text-white p-4 sm:p-6 lg:p-8 flex-shrink-0">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-black mb-1 sm:mb-2">
                      Заказать проект
                    </h2>
                    <p className="text-white/80 text-sm sm:text-base lg:text-lg">
                      Получите персональное предложение
                    </p>
                  </div>
                  <motion.button
                    onClick={onClose}
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-[#F2C14E] hover:text-[#1B3A2B] transition-colors flex-shrink-0"
                  >
                    <X className="w-5 h-5 sm:w-6 sm:h-6" />
                  </motion.button>
                </div>
              </div>

              <div className="p-4 sm:p-6 lg:p-8 flex-1 overflow-y-auto">
                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="text-center py-16"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{
                          delay: 0.2,
                          type: "spring",
                          duration: 0.6,
                        }}
                        className="w-24 h-24 bg-gradient-to-r from-green-400 to-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
                      >
                        <CheckCircle className="w-12 h-12 text-white" />
                      </motion.div>
                      <h3 className="text-3xl font-bold text-[#1B3A2B] mb-4">
                        Заявка успешно отправлена!
                      </h3>
                      <p className="text-[#4E6E5D] text-xl max-w-lg mx-auto">
                        Наш специалист свяжется с вами в течение 15 минут для
                        уточнения деталей проекта
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <form
                        onSubmit={handleSubmit}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                      >
                        <div className="space-y-6">
                          <div>
                            <label className="block text-sm font-semibold text-[#1B3A2B] mb-3">
                              Ваше имя *
                            </label>
                            <div className="relative">
                              <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#4E6E5D]" />
                              <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                className="w-full pl-12 pr-4 py-4 border-2 border-[#E5E5E5] rounded-2xl focus:outline-none focus:border-[#F2C14E] transition-all duration-300 text-lg hover:border-[#F2C14E]/50"
                                placeholder="Введите ваше имя"
                                required
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-semibold text-[#1B3A2B] mb-3">
                              Телефон *
                            </label>
                            <div className="relative">
                              <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#4E6E5D]" />
                              <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleInputChange}
                                className="w-full pl-12 pr-4 py-4 border-2 border-[#E5E5E5] rounded-2xl focus:outline-none focus:border-[#F2C14E] transition-all duration-300 text-lg hover:border-[#F2C14E]/50"
                                placeholder="+7 (___) ___-__-__"
                                required
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-semibold text-[#1B3A2B] mb-3">
                              Email *
                            </label>
                            <div className="relative">
                              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#4E6E5D]" />
                              <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                className="w-full pl-12 pr-4 py-4 border-2 border-[#E5E5E5] rounded-2xl focus:outline-none focus:border-[#F2C14E] transition-all duration-300 text-lg hover:border-[#F2C14E]/50"
                                placeholder="your@email.com"
                                required
                              />
                            </div>
                          </div>
                        </div>

                        <div className="space-y-6">
                          <div>
                            <label className="block text-sm font-semibold text-[#1B3A2B] mb-3">
                              Тип дома *
                            </label>
                            <div className="relative">
                              <Home className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#4E6E5D]" />
                              <select
                                name="houseType"
                                value={formData.houseType}
                                onChange={handleInputChange}
                                className="w-full pl-12 pr-4 py-4 border-2 border-[#E5E5E5] rounded-2xl focus:outline-none focus:border-[#F2C14E] transition-all duration-300 text-lg appearance-none bg-white hover:border-[#F2C14E]/50"
                                required
                              >
                                <option value="">Выберите тип дома</option>
                                <option value="frame">Каркасный дом</option>
                                <option value="timber">Дом из бруса</option>
                                <option value="brick">Кирпичный дом</option>
                              </select>
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-semibold text-[#1B3A2B] mb-3">
                              Дополнительные пожелания
                            </label>
                            <div className="relative">
                              <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-[#4E6E5D]" />
                              <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleInputChange}
                                rows={6}
                                className="w-full pl-12 pr-4 py-4 border-2 border-[#E5E5E5] rounded-2xl focus:outline-none focus:border-[#F2C14E] transition-all duration-300 text-lg resize-none hover:border-[#F2C14E]/50"
                                placeholder="Расскажите о ваших пожеланиях, требованиях к проекту, желаемых сроках..."
                              />
                            </div>
                          </div>

                          <div className="bg-gradient-to-r from-[#F2C14E]/10 to-[#ffd700]/10 p-6 rounded-2xl border border-[#F2C14E]/20">
                            <h4 className="font-bold text-[#1B3A2B] mb-2">
                              Что дальше?
                            </h4>
                            <ul className="text-sm text-[#4E6E5D] space-y-1">
                              <li>• Консультация в течение 15 минут</li>
                              <li>• Бесплатный выезд специалиста</li>
                              <li>• Индивидуальный расчет стоимости</li>
                              <li>• Подготовка проектного предложения</li>
                            </ul>
                          </div>
                        </div>

                        <div className="lg:col-span-2 pt-4">
                          <motion.button
                            type="submit"
                            disabled={!isFormValid || isLoading}
                            whileHover={isFormValid ? { scale: 1.02 } : {}}
                            whileTap={isFormValid ? { scale: 0.98 } : {}}
                            className={`w-full py-5 rounded-2xl font-bold text-xl transition-all duration-300 flex items-center justify-center gap-3 ${
                              isFormValid && !isLoading
                                ? "bg-gradient-to-r from-[#F2C14E] to-[#e6b93c] text-[#1B3A2B] hover:shadow-xl shadow-lg"
                                : "bg-[#E5E5E5] text-[#4E6E5D] cursor-not-allowed"
                            }`}
                          >
                            {isLoading ? (
                              <>
                                <motion.div
                                  animate={{ rotate: 360 }}
                                  transition={{
                                    duration: 1,
                                    repeat: Infinity,
                                    ease: "linear",
                                  }}
                                  className="w-6 h-6 border-2 border-[#1B3A2B] border-t-transparent rounded-full"
                                />
                                Отправляем заявку...
                              </>
                            ) : (
                              <>
                                Получить персональное предложение
                                <Send className="w-6 h-6" />
                              </>
                            )}
                          </motion.button>

                          <p className="text-sm text-[#4E6E5D] text-center mt-4">
                            Нажимая кнопку, вы соглашаетесь с{" "}
                            <span className="text-[#F2C14E] hover:underline cursor-pointer">
                              политикой конфиденциальности
                            </span>
                          </p>
                        </div>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
