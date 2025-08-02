"use client";

import React from "react";
import { motion } from "framer-motion";

interface ResponsiveContainerProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
}

const maxWidthClasses = {
  sm: "max-w-screen-sm",
  md: "max-w-screen-md", 
  lg: "max-w-screen-lg",
  xl: "max-w-screen-xl",
  "2xl": "max-w-screen-2xl",
  full: "max-w-full"
};

export const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({
  children,
  className = "",
  maxWidth = "xl"
}) => {
  return (
    <div 
      className={`
        w-full mx-auto px-4 sm:px-6 lg:px-8 
        ${maxWidthClasses[maxWidth]} 
        ${className}
      `}
    >
      {children}
    </div>
  );
};

interface ResponsiveGridProps {
  children: React.ReactNode;
  className?: string;
  cols?: {
    default?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  gap?: "sm" | "md" | "lg" | "xl";
}

const gapClasses = {
  sm: "gap-3 sm:gap-4",
  md: "gap-4 sm:gap-6",
  lg: "gap-6 sm:gap-8",
  xl: "gap-8 sm:gap-12"
};

export const ResponsiveGrid: React.FC<ResponsiveGridProps> = ({
  children,
  className = "",
  cols = { default: 1, sm: 2, md: 3, lg: 4 },
  gap = "md"
}) => {
  const gridClasses = [
    `grid-cols-${cols.default || 1}`,
    cols.sm && `sm:grid-cols-${cols.sm}`,
    cols.md && `md:grid-cols-${cols.md}`,
    cols.lg && `lg:grid-cols-${cols.lg}`,
    cols.xl && `xl:grid-cols-${cols.xl}`,
  ].filter(Boolean).join(" ");

  return (
    <div className={`grid ${gridClasses} ${gapClasses[gap]} ${className}`}>
      {children}
    </div>
  );
};

interface ResponsiveTextProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";
  size?: "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl";
  className?: string;
}

const textSizeClasses = {
  xs: "text-xs sm:text-sm",
  sm: "text-sm sm:text-base",
  base: "text-base sm:text-lg",
  lg: "text-lg sm:text-xl",
  xl: "text-xl sm:text-2xl",
  "2xl": "text-2xl sm:text-3xl",
  "3xl": "text-3xl sm:text-4xl lg:text-5xl",
  "4xl": "text-4xl sm:text-5xl lg:text-6xl",
  "5xl": "text-5xl sm:text-6xl lg:text-7xl xl:text-8xl"
};

export const ResponsiveText: React.FC<ResponsiveTextProps> = ({
  children,
  as: Component = "p",
  size = "base",
  className = ""
}) => {
  return (
    <Component className={`${textSizeClasses[size]} ${className}`}>
      {children}
    </Component>
  );
};

interface ResponsiveButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

const buttonVariantClasses = {
  primary: "bg-gradient-to-r from-[#1B3A2B] to-[#0f2219] text-white hover:from-[#F2C14E] hover:to-[#e6b93c] hover:text-black",
  secondary: "bg-[#F2C14E] text-black hover:bg-[#e6b93c]",
  outline: "border-2 border-[#F2C14E] text-[#F2C14E] hover:bg-[#F2C14E] hover:text-black"
};

const buttonSizeClasses = {
  sm: "px-4 py-2 text-sm rounded-lg",
  md: "px-6 py-3 text-base rounded-xl",
  lg: "px-8 py-4 text-lg rounded-xl"
};

export const ResponsiveButton: React.FC<ResponsiveButtonProps> = ({
  children,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
  type = "button"
}) => {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={`
        ${buttonVariantClasses[variant]}
        ${buttonSizeClasses[size]}
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
        font-bold shadow-lg hover:shadow-xl transition-all duration-300 touch-target
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
};

interface ResponsiveCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export const ResponsiveCard: React.FC<ResponsiveCardProps> = ({
  children,
  className = "",
  hover = true
}) => {
  return (
    <motion.div
      whileHover={hover ? { y: -5, scale: 1.02 } : {}}
      className={`
        bg-white p-4 sm:p-6 lg:p-8 
        rounded-xl sm:rounded-2xl lg:rounded-3xl 
        shadow-lg hover:shadow-2xl 
        transition-all duration-300 
        border border-gray-100 
        card-responsive
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
};

interface ResponsiveSectionProps {
  children: React.ReactNode;
  className?: string;
  background?: "white" | "gray" | "gradient";
  padding?: "sm" | "md" | "lg" | "xl";
}

const backgroundClasses = {
  white: "bg-white",
  gray: "bg-[#F9F9F6]",
  gradient: "bg-gradient-to-b from-white to-[#F9F9F6]"
};

const paddingClasses = {
  sm: "py-8 sm:py-12",
  md: "py-12 sm:py-16 lg:py-20",
  lg: "py-16 sm:py-20 lg:py-24",
  xl: "py-20 sm:py-24 lg:py-28 xl:py-32"
};

export const ResponsiveSection: React.FC<ResponsiveSectionProps> = ({
  children,
  className = "",
  background = "white",
  padding = "md"
}) => {
  return (
    <section className={`
      ${backgroundClasses[background]}
      ${paddingClasses[padding]}
      ${className}
    `}>
      {children}
    </section>
  );
};
