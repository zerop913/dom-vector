"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calculator,
  Home,
  Plus,
  Check,
  ArrowRight,
  ChevronRight,
  Square,
  Users,
  Zap,
  Building,
} from "lucide-react";
import { HouseType, AdditionalOption } from "@/types/calculatorTypes";
import {
  HOUSE_TYPES,
  ADDITIONAL_OPTIONS,
  CALCULATOR_STEPS,
} from "@/data/calculator/calculatorData";

const OptionCard: React.FC<{
  option: AdditionalOption;
  selectedOptions: string[];
  handleOptionChange: (option: string, checked: boolean) => void;
}> = ({ option, selectedOptions, handleOptionChange }) => {
  const isSelected = selectedOptions.includes(option.value);

  return (
    <motion.label
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`block p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
        isSelected
          ? "bg-[#1B3A2B] text-white shadow-xl"
          : "bg-white hover:bg-gray-50 shadow-md"
      }`}
    >
      <input
        type="checkbox"
        value={option.value}
        checked={isSelected}
        onChange={(e) => handleOptionChange(option.value, e.target.checked)}
        className="sr-only"
      />
      <div className="flex items-start gap-4">
        <div
          className={`w-6 h-6 rounded-lg border-2 mt-1 flex items-center justify-center ${
            isSelected ? "border-[#F2C14E] bg-[#F2C14E]" : "border-gray-300"
          }`}
        >
          {isSelected && <Check className="w-4 h-4 text-[#1B3A2B]" />}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <option.icon
              className={`w-5 h-5 ${
                isSelected ? "text-[#F2C14E]" : "text-[#4E6E5D]"
              }`}
            />
            <h5 className="font-semibold">{option.label}</h5>
          </div>
          <p
            className={`text-sm mb-3 ${
              isSelected ? "text-white/80" : "text-[#4E6E5D]"
            }`}
          >
            {option.description}
          </p>
          <div
            className={`font-bold ${
              isSelected ? "text-[#F2C14E]" : "text-[#1B3A2B]"
            }`}
          >
            +{option.price.toLocaleString("ru-RU")} ₽
          </div>
        </div>
      </div>
    </motion.label>
  );
};

const CalculatorSection: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<
    "house" | "options" | "result"
  >("house");
  const [selectedHouseType, setSelectedHouseType] = useState<string>("");
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const handleHouseTypeChange = (houseType: string) => {
    setSelectedHouseType(houseType);
    setCurrentStep("options");
  };

  const handleOptionChange = (option: string, checked: boolean) => {
    if (checked) {
      setSelectedOptions([...selectedOptions, option]);
    } else {
      setSelectedOptions(selectedOptions.filter((opt) => opt !== option));
    }
  };

  const calculatePrice = () => {
    const houseType = HOUSE_TYPES.find(
      (type) => type.value === selectedHouseType
    );
    const basePrice = houseType ? houseType.basePrice : 0;
    const optionsPrice = selectedOptions.reduce((sum, optionValue) => {
      const option = ADDITIONAL_OPTIONS.find(
        (opt) => opt.value === optionValue
      );
      return sum + (option ? option.price : 0);
    }, 0);
    return basePrice + optionsPrice;
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString("ru-RU");
  };

  const goToResult = () => {
    setCurrentStep("result");
  };

  const resetCalculator = () => {
    setCurrentStep("house");
    setSelectedHouseType("");
    setSelectedOptions([]);
  };

  const getCategoryOptions = (category: string) => {
    return ADDITIONAL_OPTIONS.filter((option) => option.category === category);
  };

  const totalPrice = calculatePrice();

  const steps = CALCULATOR_STEPS.map((step) => ({
    ...step,
    completed:
      step.id === "house"
        ? selectedHouseType !== ""
        : step.id === "options"
        ? currentStep === "result"
        : step.id === "result"
        ? currentStep === "result"
        : false,
  }));

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 px-6 py-2 bg-[#1B3A2B] text-[#F2C14E] rounded-full font-semibold text-sm tracking-wide uppercase mb-6">
            <Calculator className="w-4 h-4" />
            Калькулятор стоимости
          </div>
          <h2 className="text-4xl md:text-5xl font-accent font-bold text-[#1B3A2B] mb-6">
            Рассчитайте стоимость дома
          </h2>
          <p className="text-xl text-[#4E6E5D] max-w-3xl mx-auto">
            Пошаговый расчет стоимости с подробной детализацией
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          className="max-w-2xl mx-auto mb-12"
        >
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <React.Fragment key={step.id}>
                <div className="flex flex-col items-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold text-lg transition-all duration-300 ${
                      step.completed
                        ? "bg-[#1B3A2B] border-[#1B3A2B] text-white"
                        : currentStep === step.id
                        ? "bg-[#F2C14E] border-[#F2C14E] text-[#1B3A2B]"
                        : "bg-white border-gray-300 text-gray-500"
                    }`}
                  >
                    {step.completed ? <Check className="w-6 h-6" /> : index + 1}
                  </motion.div>
                  <span
                    className={`mt-2 text-sm font-medium ${
                      step.completed || currentStep === step.id
                        ? "text-[#1B3A2B]"
                        : "text-gray-500"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-4 ${
                      steps[index + 1].completed
                        ? "bg-[#1B3A2B]"
                        : "bg-gray-300"
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </motion.div>

        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {currentStep === "house" && (
              <motion.div
                key="house-selection"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {HOUSE_TYPES.map((houseType, index) => (
                  <motion.div
                    key={houseType.value}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    onClick={() => handleHouseTypeChange(houseType.value)}
                    className={`relative p-8 rounded-3xl cursor-pointer transition-all duration-300 group hover:scale-105 ${
                      selectedHouseType === houseType.value
                        ? "bg-gradient-to-br from-[#1B3A2B] to-[#4E6E5D] text-white shadow-2xl"
                        : "bg-[#F9F9F6] hover:bg-white hover:shadow-xl text-[#1B3A2B]"
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-6xl mb-4">{houseType.image}</div>
                      <h3 className="text-2xl font-bold mb-2">
                        {houseType.label}
                      </h3>
                      <p
                        className={`text-sm mb-4 ${
                          selectedHouseType === houseType.value
                            ? "text-white/80"
                            : "text-[#4E6E5D]"
                        }`}
                      >
                        {houseType.description}
                      </p>
                      <div className="space-y-2 mb-6">
                        <div
                          className={`flex items-center justify-center gap-2 text-sm ${
                            selectedHouseType === houseType.value
                              ? "text-white/80"
                              : "text-[#4E6E5D]"
                          }`}
                        >
                          <Square className="w-4 h-4" />
                          {houseType.area}
                        </div>
                        <div
                          className={`flex items-center justify-center gap-2 text-sm ${
                            selectedHouseType === houseType.value
                              ? "text-white/80"
                              : "text-[#4E6E5D]"
                          }`}
                        >
                          <Users className="w-4 h-4" />
                          {houseType.rooms}
                        </div>
                      </div>
                      <div
                        className={`text-3xl font-bold mb-4 ${
                          selectedHouseType === houseType.value
                            ? "text-[#F2C14E]"
                            : "text-[#1B3A2B]"
                        }`}
                      >
                        {formatPrice(houseType.basePrice)} ₽
                      </div>
                      <div
                        className={`px-6 py-3 rounded-full text-sm font-semibold ${
                          selectedHouseType === houseType.value
                            ? "bg-[#F2C14E] text-[#1B3A2B]"
                            : "bg-[#1B3A2B] text-white group-hover:bg-[#F2C14E] group-hover:text-[#1B3A2B]"
                        } transition-colors`}
                      >
                        Выбрать
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {currentStep === "options" && (
              <motion.div
                key="options-selection"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="space-y-12"
              >
                <div className="text-center">
                  <h3 className="text-3xl font-bold text-[#1B3A2B] mb-4">
                    Дополнительные опции
                  </h3>
                  <p className="text-[#4E6E5D] text-lg">
                    Выберите дополнительные опции для вашего дома
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="space-y-4">
                    <h4 className="text-xl font-bold text-[#1B3A2B] mb-4 flex items-center gap-3">
                      <Building className="w-6 h-6 text-[#F2C14E]" />
                      Фундамент
                    </h4>
                    {getCategoryOptions("foundation").map((option) => (
                      <OptionCard
                        key={option.value}
                        option={option}
                        selectedOptions={selectedOptions}
                        handleOptionChange={handleOptionChange}
                      />
                    ))}
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-xl font-bold text-[#1B3A2B] mb-4 flex items-center gap-3">
                      <Home className="w-6 h-6 text-[#F2C14E]" />
                      Комфорт
                    </h4>
                    {getCategoryOptions("comfort").map((option) => (
                      <OptionCard
                        key={option.value}
                        option={option}
                        selectedOptions={selectedOptions}
                        handleOptionChange={handleOptionChange}
                      />
                    ))}
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-xl font-bold text-[#1B3A2B] mb-4 flex items-center gap-3">
                      <Zap className="w-6 h-6 text-[#F2C14E]" />
                      Энергоэффективность
                    </h4>
                    {getCategoryOptions("energy").map((option) => (
                      <OptionCard
                        key={option.value}
                        option={option}
                        selectedOptions={selectedOptions}
                        handleOptionChange={handleOptionChange}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex justify-center gap-4 pt-8">
                  <motion.button
                    onClick={() => setCurrentStep("house")}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 rounded-2xl border-2 border-[#1B3A2B] text-[#1B3A2B] font-semibold hover:bg-[#1B3A2B] hover:text-white transition-colors"
                  >
                    Назад
                  </motion.button>
                  <motion.button
                    onClick={goToResult}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 rounded-2xl bg-[#F2C14E] text-[#1B3A2B] font-semibold hover:bg-[#e6b93c] transition-colors flex items-center gap-3"
                  >
                    Рассчитать стоимость
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </div>
              </motion.div>
            )}

            {currentStep === "result" && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="max-w-4xl mx-auto"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-[#F9F9F6] p-8 rounded-3xl">
                    <h3 className="text-2xl font-bold text-[#1B3A2B] mb-6">
                      Ваш выбор
                    </h3>

                    {selectedHouseType && (
                      <div className="mb-6 p-6 bg-white rounded-2xl">
                        <div className="flex items-center gap-4">
                          <div className="text-3xl">
                            {
                              HOUSE_TYPES.find(
                                (type) => type.value === selectedHouseType
                              )?.image
                            }
                          </div>
                          <div>
                            <h4 className="font-bold text-lg text-[#1B3A2B]">
                              {
                                HOUSE_TYPES.find(
                                  (type) => type.value === selectedHouseType
                                )?.label
                              }
                            </h4>
                            <p className="text-[#4E6E5D] text-sm">
                              {
                                HOUSE_TYPES.find(
                                  (type) => type.value === selectedHouseType
                                )?.description
                              }
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {selectedOptions.length > 0 && (
                      <div className="space-y-3">
                        <h4 className="font-semibold text-[#1B3A2B]">
                          Дополнительные опции:
                        </h4>
                        {selectedOptions.map((optionValue) => {
                          const option = ADDITIONAL_OPTIONS.find(
                            (opt) => opt.value === optionValue
                          );
                          return option ? (
                            <div
                              key={option.value}
                              className="flex items-center justify-between p-4 bg-white rounded-xl"
                            >
                              <div className="flex items-center gap-3">
                                <option.icon className="w-5 h-5 text-[#F2C14E]" />
                                <span className="font-medium">
                                  {option.label}
                                </span>
                              </div>
                              <span className="font-bold text-[#1B3A2B]">
                                +{formatPrice(option.price)} ₽
                              </span>
                            </div>
                          ) : null;
                        })}
                      </div>
                    )}
                  </div>

                  <div className="bg-gradient-to-br from-[#1B3A2B] to-[#4E6E5D] p-8 rounded-3xl text-white">
                    <h3 className="text-2xl font-bold mb-8 text-center">
                      Итоговая стоимость
                    </h3>

                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="text-center mb-8"
                    >
                      <div className="text-5xl font-bold text-[#F2C14E] mb-2">
                        {formatPrice(totalPrice)} ₽
                      </div>
                      <div className="text-white/80">
                        Полная стоимость проекта
                      </div>
                    </motion.div>

                    <div className="space-y-3 bg-white/10 p-6 rounded-2xl backdrop-blur-sm mb-8">
                      {HOUSE_TYPES.find(
                        (type) => type.value === selectedHouseType
                      ) && (
                        <div className="flex justify-between">
                          <span>Базовая стоимость:</span>
                          <span className="font-semibold">
                            {formatPrice(
                              HOUSE_TYPES.find(
                                (type) => type.value === selectedHouseType
                              )!.basePrice
                            )}{" "}
                            ₽
                          </span>
                        </div>
                      )}
                      {selectedOptions.length > 0 && (
                        <div className="flex justify-between">
                          <span>Доп. опции:</span>
                          <span className="font-semibold text-[#F2C14E]">
                            +
                            {formatPrice(
                              selectedOptions.reduce((sum, optionValue) => {
                                const option = ADDITIONAL_OPTIONS.find(
                                  (opt) => opt.value === optionValue
                                );
                                return sum + (option ? option.price : 0);
                              }, 0)
                            )}{" "}
                            ₽
                          </span>
                        </div>
                      )}
                      <div className="border-t border-white/20 pt-3 mt-3 flex justify-between font-bold text-lg">
                        <span>Итого:</span>
                        <span className="text-[#F2C14E]">
                          {formatPrice(totalPrice)} ₽
                        </span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          const event = new CustomEvent("openOrderModal");
                          window.dispatchEvent(event);
                        }}
                        className="w-full bg-[#F2C14E] text-[#1B3A2B] px-6 py-4 rounded-2xl font-bold text-lg hover:bg-[#e6b93c] transition-colors flex items-center justify-center gap-3 shadow-lg"
                      >
                        Заказать проект
                        <ArrowRight className="w-5 h-5" />
                      </motion.button>

                      <button
                        onClick={resetCalculator}
                        className="w-full bg-white/10 text-white px-6 py-3 rounded-2xl font-semibold hover:bg-white/20 transition-colors"
                      >
                        Новый расчет
                      </button>
                    </div>

                    <div className="text-center text-sm text-white/70 mt-4">
                      * Окончательная стоимость может отличаться
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default CalculatorSection;
