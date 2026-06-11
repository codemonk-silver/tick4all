"use client";

import { Search } from "lucide-react";

interface EventSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export default function EventSearch({ value, onChange }: EventSearchProps) {
  return (
    <div className="relative">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A1A1AA]" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search events, categories, locations..."
        className="w-full pl-12 pr-4 py-3 rounded-xl bg-[#171728] border border-[#2A2A3D] text-white placeholder-[#A1A1AA]/50 focus:border-[#F5B301] focus:outline-none transition-colors"
      />
    </div>
  );
}
