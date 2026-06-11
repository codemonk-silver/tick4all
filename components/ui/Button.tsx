"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  href?: string;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  type = "button",
  disabled = false,
  href,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 cursor-pointer";

  const variants = {
    primary:
      "bg-[#F5B301] text-[#080812] hover:bg-[#FFD700] hover:shadow-[0_0_30px_rgba(245,179,1,0.3)]",
    secondary:
      "bg-[#7C3AED] text-white hover:bg-[#8B5CF6] hover:shadow-[0_0_30px_rgba(124,58,237,0.3)]",
    outline:
      "border-2 border-[#F5B301] text-[#F5B301] hover:bg-[#F5B301] hover:text-[#080812]",
    ghost:
      "text-white hover:text-[#F5B301] hover:bg-white/5",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const combinedClass = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className} ${disabled ? "opacity-50 cursor-not-allowed" : ""}`;

  const MotionComponent = href ? motion.a : motion.button;

  return (
    <MotionComponent
      href={href}
      type={href ? undefined : type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClass}
      whileHover={{ scale: disabled ? 1 : 1.03 }}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
    >
      {children}
    </MotionComponent>
  );
}
