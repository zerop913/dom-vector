"use client";

import React, { useState, useEffect } from "react";
import { OrderModal } from "./OrderModal";

export const GlobalModalManager = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleOpenModal = () => {
      setIsModalOpen(true);
    };

    window.addEventListener("openOrderModal", handleOpenModal);

    const handleOrderButtonClick = () => {
      setIsModalOpen(true);
    };

    const orderButtons = document.querySelectorAll(
      "#order-btn, #order-cta-btn, [data-order-btn]"
    );
    orderButtons.forEach((btn) => {
      btn.addEventListener("click", handleOrderButtonClick);
    });

    return () => {
      window.removeEventListener("openOrderModal", handleOpenModal);
      orderButtons.forEach((btn) => {
        btn.removeEventListener("click", handleOrderButtonClick);
      });
    };
  }, []);

  return (
    <OrderModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
  );
};
