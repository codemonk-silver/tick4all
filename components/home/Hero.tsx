"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Ticket, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#7C3AED]/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#F5B301]/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#7C3AED]/5 rounded-full blur-[150px]" />
      </div>

      {/* Floating Cards */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-32 left-[10%] hidden lg:block"
      >
        <div className="w-48 h-32 rounded-2xl bg-gradient-to-br from-[#171728] to-[#11111F] border border-[#2A2A3D] p-4 shadow-2xl">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-[#F5B301]/20 flex items-center justify-center">
              <Ticket className="w-4 h-4 text-[#F5B301]" />
            </div>
            <span className="text-xs text-[#A1A1AA]">Music Fest</span>
          </div>
          <div className="text-white font-bold text-sm">NYC Music Fest 2026</div>
          <div className="text-[#F5B301] text-xs mt-1">From $20</div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 20, 0], rotate: [0, -2, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-32 right-[10%] hidden lg:block"
      >
        <div className="w-48 h-32 rounded-2xl bg-gradient-to-br from-[#171728] to-[#11111F] border border-[#2A2A3D] p-4 shadow-2xl">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-[#7C3AED]/20 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#7C3AED]" />
            </div>
            <span className="text-xs text-[#A1A1AA]">Comedy</span>
          </div>
          <div className="text-white font-bold text-sm">Laugh Out Loud</div>
          <div className="text-[#F5B301] text-xs mt-1">From $15</div>
        </div>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5B301]/10 border border-[#F5B301]/20 mb-6">
            <Sparkles className="w-4 h-4 text-[#F5B301]" />
            <span className="text-[#F5B301] text-sm font-medium">30+ Premium Events Available</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
        >
          Your Ticket to{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5B301] to-[#7C3AED]">
            Movies, Concerts,
          </span>{" "}
          Football & Live Events
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-[#A1A1AA] max-w-2xl mx-auto mb-10"
        >
          Discover exciting events, choose your ticket, and book instantly through WhatsApp or Email.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/events"
            className="flex items-center gap-2 px-8 py-4 bg-[#F5B301] text-[#080812] font-bold rounded-xl hover:bg-[#FFD700] transition-all hover:shadow-[0_0_40px_rgba(245,179,1,0.4)]"
          >
            <Ticket className="w-5 h-5" />
            Explore Events
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/events"
            className="flex items-center gap-2 px-8 py-4 border-2 border-[#2A2A3D] text-white font-semibold rounded-xl hover:border-[#F5B301] hover:text-[#F5B301] transition-all"
          >
            <Sparkles className="w-5 h-5" />
            View Featured Tickets
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
        >
          {[
            { value: "30+", label: "Events" },
            { value: "20+", label: "Categories" },
            { value: "15+", label: "Cities" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-[#F5B301]">{stat.value}</div>
              <div className="text-sm text-[#A1A1AA]">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
