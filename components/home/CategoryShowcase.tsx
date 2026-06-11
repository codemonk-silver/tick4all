"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Film, Music, Trophy, Smile, Drama, Cpu, Briefcase, Sun, Moon, Heart, Baby, Sparkles, Palette, UtensilsCrossed, Gamepad2, Wrench, ArrowRight } from "lucide-react";
import { categories } from "@/data/categories";
import SectionHeading from "@/components/ui/SectionHeading";

const iconMap: Record<string, React.ElementType> = {
  Film, Music, Trophy, Smile, Drama, Cpu, Briefcase, Sun, Moon, Heart, Baby, Sparkles, Palette, UtensilsCrossed, Gamepad2, Wrench,
};

export default function CategoryShowcase() {
  return (
    <section className="py-20 bg-[#11111F]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Browse by Category"
          subtitle="Find Your Vibe"
        />

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {categories.map((category, index) => {
            const Icon = iconMap[category.icon] || Sparkles;
            return (
              <motion.div
                key={category.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  href={`/events?category=${encodeURIComponent(category.name)}`}
                  className="group block p-5 rounded-2xl bg-[#171728] border border-[#2A2A3D] hover:border-[#F5B301]/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,179,1,0.1)]"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F5B301]/20 to-[#7C3AED]/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-[#F5B301]" />
                  </div>
                  <h3 className="text-white font-semibold text-sm group-hover:text-[#F5B301] transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-[#A1A1AA] text-xs mt-1">{category.eventCount} events</p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
