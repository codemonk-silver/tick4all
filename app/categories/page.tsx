"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Film, Music, Trophy, Smile, Drama, Cpu, Briefcase, Sun, Moon, Heart, Baby, Sparkles, Palette, UtensilsCrossed, Gamepad2, Wrench } from "lucide-react";
import { categories } from "@/data/categories";
import { events } from "@/data/events";
import SectionHeading from "@/components/ui/SectionHeading";

const iconMap: Record<string, React.ElementType> = {
  Film, Music, Trophy, Smile, Drama, Cpu, Briefcase, Sun, Moon, Heart, Baby, Sparkles, Palette, UtensilsCrossed, Gamepad2, Wrench,
};

export default function CategoriesPage() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Event Categories"
          subtitle="Browse All"
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => {
            const Icon = iconMap[category.icon] || Sparkles;
            const categoryEvents = events.filter((e) => e.category === category.name);
            const minPrice = categoryEvents.length > 0
              ? Math.min(...categoryEvents.flatMap((e) => e.tickets.map((t) => t.price)))
              : 0;

            return (
              <motion.div
                key={category.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  href={`/events?category=${encodeURIComponent(category.name)}`}
                  className="group block p-6 rounded-2xl bg-[#171728] border border-[#2A2A3D] hover:border-[#F5B301]/40 transition-all duration-300 hover:shadow-[0_0_40px_rgba(245,179,1,0.1)]"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#F5B301]/20 to-[#7C3AED]/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7 text-[#F5B301]" />
                    </div>
                    <div className="w-10 h-10 rounded-full bg-[#2A2A3D] flex items-center justify-center group-hover:bg-[#F5B301] transition-colors">
                      <ArrowRight className="w-4 h-4 text-[#A1A1AA] group-hover:text-[#080812]" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-[#F5B301] transition-colors mb-2">
                    {category.name}
                  </h3>
                  <p className="text-[#A1A1AA] text-sm mb-4">
                    {categoryEvents.length} event{categoryEvents.length !== 1 ? "s" : ""} available
                  </p>

                  {minPrice > 0 && (
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#A1A1AA]">From</span>
                      <span className="text-[#F5B301] font-bold">${minPrice}</span>
                    </div>
                  )}
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
