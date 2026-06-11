"use client";

import { motion } from "framer-motion";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "gold" | "purple" | "success" | "danger";
  className?: string;
}

export default function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  const variants = {
    default: "bg-[#2A2A3D] text-[#A1A1AA]",
    gold: "bg-[#F5B301]/20 text-[#F5B301] border border-[#F5B301]/30",
    purple: "bg-[#7C3AED]/20 text-[#7C3AED] border border-[#7C3AED]/30",
    success: "bg-[#22C55E]/20 text-[#22C55E] border border-[#22C55E]/30",
    danger: "bg-[#EF4444]/20 text-[#EF4444] border border-[#EF4444]/30",
  };

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wider ${variants[variant]} ${className}`}
    >
      {children}
    </motion.span>
  );
}
