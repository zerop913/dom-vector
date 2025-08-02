"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/assets/Logo";
import { NAV_LINKS } from "@/data/ui/navigation";
import { COMPANY_CONTACTS, COMPANY_NAME } from "@/data/business/company";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleOrderClick = () => {
    const event = new CustomEvent("openOrderModal");
    window.dispatchEvent(event);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 min-h-[64px] sm:min-h-[72px] lg:min-h-[80px]">
      <div
        className={`transition-all duration-500 h-full flex items-center ${
          isScrolled
            ? "bg-white/95 backdrop-blur-xl shadow-2xl border-b border-white/20"
            : "bg-white/90 backdrop-blur-lg shadow-lg border-b border-gray-200/30"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 lg:py-5">
          <div className="flex items-center justify-between h-full">
            <Link
              href="/"
              className="flex items-center space-x-2 sm:space-x-3 group"
            >
              <div className="transition-transform duration-300 group-hover:scale-105 w-8 h-8 sm:w-[38px] sm:h-[38px] flex items-center justify-center">
                <Logo size={32} />
              </div>
              <span className="text-lg sm:text-xl lg:text-2xl font-black text-[#1B3A2B] group-hover:text-[#F2C14E] transition-colors leading-none">
                {COMPANY_NAME}
              </span>
            </Link>

            <nav className="hidden xl:flex items-center space-x-6 lg:space-x-8 h-full">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative text-gray-700 hover:text-[#1B3A2B] transition-colors font-semibold group text-sm lg:text-base flex items-center h-full py-2"
                >
                  {link.title}
                  <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#F2C14E] group-hover:w-full transition-all duration-300"></div>
                </Link>
              ))}
            </nav>

            <div className="hidden lg:flex items-center space-x-3 xl:space-x-6 h-full">
              <a
                href={`tel:${COMPANY_CONTACTS.phone}`}
                className="flex items-center space-x-2 text-gray-700 hover:text-[#1B3A2B] transition-colors group py-2"
              >
                <Phone className="h-4 w-4 text-[#F2C14E] group-hover:scale-110 transition-transform" />
                <span className="font-semibold text-sm xl:text-base">
                  {COMPANY_CONTACTS.phone}
                </span>
              </a>

              <button
                onClick={handleOrderClick}
                className="bg-gradient-to-r from-[#1B3A2B] to-[#0f2219] text-white px-4 xl:px-8 py-2 xl:py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:from-[#F2C14E] hover:to-[#e6b93c] hover:text-black text-sm xl:text-base"
              >
                <span className="hidden xl:inline">Заказать дом</span>
                <span className="xl:hidden">Заказать</span>
              </button>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="xl:hidden p-2 text-gray-700 hover:text-[#1B3A2B] transition-colors rounded-lg hover:bg-gray-100 flex items-center justify-center"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5 sm:h-6 sm:w-6" />
              ) : (
                <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
              )}
            </button>
          </div>

          {isMenuOpen && (
            <div className="xl:hidden mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-200/50">
              <div className="space-y-2 sm:space-y-3">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-2 px-3 text-gray-700 hover:text-[#1B3A2B] hover:bg-gray-50 rounded-lg transition-colors font-medium text-sm sm:text-base"
                  >
                    {link.title}
                  </Link>
                ))}

                <div className="pt-3 space-y-3">
                  <a
                    href={`tel:${COMPANY_CONTACTS.phone}`}
                    className="flex items-center space-x-2 py-2 px-3 text-gray-700 hover:bg-gray-50 rounded-lg"
                  >
                    <Phone className="h-4 w-4 text-[#F2C14E]" />
                    <span className="font-medium text-sm sm:text-base">
                      {COMPANY_CONTACTS.phone}
                    </span>
                  </a>

                  <button
                    onClick={() => {
                      handleOrderClick();
                      setIsMenuOpen(false);
                    }}
                    className="w-full bg-gradient-to-r from-[#1B3A2B] to-[#0f2219] text-white py-3 rounded-xl font-bold shadow-lg hover:from-[#F2C14E] hover:to-[#e6b93c] hover:text-black transition-all duration-300 text-sm sm:text-base"
                  >
                    Заказать дом
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
