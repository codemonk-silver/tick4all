"use client";

import { motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { categories } from "@/data/categories";

interface EventFiltersProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedLocation: string;
  onLocationChange: (location: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  priceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
  featuredOnly: boolean;
  onFeaturedChange: (featured: boolean) => void;
}

const locations = ["All", "New York, USA", "Los Angeles, USA", "Miami, USA", "London, UK", "San Francisco, USA", "Chicago, USA", "Houston, USA", "Berlin, Germany", "Madrid, Spain", "Paris, France", "Milan, Italy", "Tokyo, Japan", "Seoul, South Korea", "Toronto, Canada", "Dubai, UAE", "Boston, USA", "Atlanta, USA", "New Orleans, USA", "Orlando, USA"];

const sortOptions = [
  { value: "latest", label: "Latest Events" },
  { value: "upcoming", label: "Upcoming Soon" },
  { value: "price-low", label: "Lowest Price" },
  { value: "price-high", label: "Highest Price" },
  { value: "featured", label: "Featured First" },
];

export default function EventFilters({
  selectedCategory,
  onCategoryChange,
  selectedLocation,
  onLocationChange,
  sortBy,
  onSortChange,
  priceRange,
  onPriceRangeChange,
  featuredOnly,
  onFeaturedChange,
}: EventFiltersProps) {
  const hasFilters = selectedCategory !== "All" || selectedLocation !== "All" || sortBy !== "latest" || priceRange[1] < 1500 || featuredOnly;

  const clearFilters = () => {
    onCategoryChange("All");
    onLocationChange("All");
    onSortChange("latest");
    onPriceRangeChange([0, 1500]);
    onFeaturedChange(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-[#F5B301]" />
          <span className="text-white font-semibold">Filters</span>
        </div>
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1 text-sm text-[#EF4444] hover:text-[#EF4444]/80 transition-colors"
          >
            <X className="w-4 h-4" />
            Reset
          </button>
        )}
      </div>

      {/* Category */}
      <div>
        <label className="text-sm text-[#A1A1AA] mb-2 block">Category</label>
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl bg-[#171728] border border-[#2A2A3D] text-white focus:border-[#F5B301] focus:outline-none transition-colors"
        >
          <option value="All">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.slug} value={cat.name}>{cat.name}</option>
          ))}
        </select>
      </div>

      {/* Location */}
      <div>
        <label className="text-sm text-[#A1A1AA] mb-2 block">Location</label>
        <select
          value={selectedLocation}
          onChange={(e) => onLocationChange(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl bg-[#171728] border border-[#2A2A3D] text-white focus:border-[#F5B301] focus:outline-none transition-colors"
        >
          {locations.map((loc) => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>
      </div>

      {/* Sort */}
      <div>
        <label className="text-sm text-[#A1A1AA] mb-2 block">Sort By</label>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl bg-[#171728] border border-[#2A2A3D] text-white focus:border-[#F5B301] focus:outline-none transition-colors"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div>
        <label className="text-sm text-[#A1A1AA] mb-2 block">
          Max Price: <span className="text-[#F5B301] font-bold">${priceRange[1]}</span>
        </label>
        <input
          type="range"
          min="0"
          max="1500"
          value={priceRange[1]}
          onChange={(e) => onPriceRangeChange([0, parseInt(e.target.value)])}
          className="w-full accent-[#F5B301]"
        />
        <div className="flex justify-between text-xs text-[#A1A1AA] mt-1">
          <span>$0</span>
          <span>$1500</span>
        </div>
      </div>

      {/* Featured */}
      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={featuredOnly}
          onChange={(e) => onFeaturedChange(e.target.checked)}
          className="w-5 h-5 rounded border-[#2A2A3D] bg-[#171728] text-[#F5B301] focus:ring-[#F5B301]"
        />
        <span className="text-white text-sm">Featured Events Only</span>
      </label>
    </motion.div>
  );
}
