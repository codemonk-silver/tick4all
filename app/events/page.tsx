"use client";

import { useState, useMemo, Suspense } from "react";
import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";
import { events } from "@/data/events";
import { filterEvents, sortEvents } from "@/utils/filters";
import EventSearch from "@/components/events/EventSearch";
import EventFilters from "@/components/events/EventFilters";
import EventGrid from "@/components/events/EventGrid";
import SectionHeading from "@/components/ui/SectionHeading";

function EventsContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [sortBy, setSortBy] = useState("latest");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const filteredEvents = useMemo(() => {
    const filtered = filterEvents(
      events,
      searchQuery,
      selectedCategory,
      selectedLocation,
      priceRange[0],
      priceRange[1],
      "",
      featuredOnly
    );
    return sortEvents(filtered, sortBy);
  }, [searchQuery, selectedCategory, selectedLocation, sortBy, priceRange, featuredOnly]);

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="All Events"
          subtitle="Discover"
          className="mb-8"
        />

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <EventSearch value={searchQuery} onChange={setSearchQuery} />
        </motion.div>

        {/* Filter Toggle (Mobile) */}
        <div className="lg:hidden mb-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#171728] border border-[#2A2A3D] text-white text-sm"
          >
            <CalendarDays className="w-4 h-4" />
            {showFilters ? "Hide Filters" : "Show Filters"}
          </button>
        </div>

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <div className={`${showFilters ? "block" : "hidden"} lg:block w-full lg:w-72 flex-shrink-0`}>
            <EventFilters
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedLocation={selectedLocation}
              onLocationChange={setSelectedLocation}
              sortBy={sortBy}
              onSortChange={setSortBy}
              priceRange={priceRange}
              onPriceRangeChange={setPriceRange}
              featuredOnly={featuredOnly}
              onFeaturedChange={setFeaturedOnly}
            />
          </div>

          {/* Events Grid */}
          <div className="flex-1">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-[#A1A1AA] text-sm">
                {filteredEvents.length} event{filteredEvents.length !== 1 ? "s" : ""} found
              </span>
            </div>
            <EventGrid events={filteredEvents} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EventsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-24 flex items-center justify-center text-white">Loading events...</div>}>
      <EventsContent />
    </Suspense>
  );
}
