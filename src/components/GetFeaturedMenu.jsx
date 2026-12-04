"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Cormorant_Garamond } from "next/font/google";
import { ArrowRight } from "lucide-react";
import MenuImage from "@/components/MenuImage";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const DEFAULT_CATEGORIES = [
  "All",
  "Pizza",
  "Burger",
  "Pasta",
  "Salad",
  "Dessert",
  "Drinks",
];

function formatPrice(price) {
  const num = Number(price);
  if (Number.isNaN(num)) return "$0";
  return Number.isInteger(num) ? `$${num}` : `$${num.toFixed(2)}`;
}

const GetFeaturedMenu = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const fetchData = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/menu");
      if (!res.ok) {
        throw new Error("Failed to load featured dishes");
      }
      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch menu items:", err);
      setError("Unable to load featured dishes right now.");
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const categories = useMemo(() => {
    const extra = items
      .map((item) => item.category?.trim())
      .filter((cat) => cat && !DEFAULT_CATEGORIES.includes(cat));
    return [...DEFAULT_CATEGORIES, ...Array.from(new Set(extra))];
  }, [items]);

  const filteredItems = useMemo(() => {
    const list =
      activeCategory === "All"
        ? items
        : items.filter(
            (item) =>
              (item.category || "").toLowerCase().trim() ===
              activeCategory.toLowerCase()
          );
    return list.slice(0, 8);
  }, [items, activeCategory]);

  return (
    <section className="w-full bg-[#fbf7f2] py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-12"
        >
          <div className="flex items-center justify-center gap-4 mb-3">
            <span className="h-px w-10 sm:w-16 bg-[#d95816]/60" />
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#d95816]">
              Chef&apos;s Selection
            </span>
            <span className="h-px w-10 sm:w-16 bg-[#d95816]/60" />
          </div>

          <h2
            className={`${cormorant.className} text-4xl sm:text-5xl font-semibold text-[#1a1a1a] tracking-tight`}
          >
            Featured Dishes
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#555555] leading-relaxed">
            Explore our most loved culinary creations, prepared fresh daily and
            organized by category for your table.
          </p>
        </motion.div>

        {/* Live Category Filter Tabs with Sliding Pill Animation */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 sm:mb-12">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 sm:px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-300 cursor-pointer border ${
                  isActive
                    ? "border-[#d95816] text-white"
                    : "bg-white border-[#e6ddd1] text-[#333333] hover:border-[#d95816] hover:text-[#d95816]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="featuredCategoryTab"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-[#d95816] shadow-sm"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Loading Skeleton */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {[1, 2, 3, 4].map((skeleton) => (
              <div
                key={skeleton}
                className="bg-white border border-[#efe7dc] overflow-hidden animate-pulse"
              >
                <div className="w-full aspect-[4/3] bg-gray-200" />
                <div className="p-5 space-y-3">
                  <div className="flex justify-between gap-4">
                    <div className="h-5 bg-gray-200 rounded w-2/3" />
                    <div className="h-5 bg-gray-200 rounded w-12" />
                  </div>
                  <div className="h-3 bg-gray-100 rounded w-full" />
                  <div className="h-3 bg-gray-100 rounded w-4/5" />
                  <div className="h-9 bg-gray-200 rounded w-full mt-4" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          /* Error State */
          <div className="text-center bg-white border border-[#efe7dc] py-12 px-6 max-w-lg mx-auto">
            <p className="text-gray-600 text-sm sm:text-base mb-4">{error}</p>
            <button
              type="button"
              onClick={fetchData}
              className="bg-[#d95816] hover:bg-[#be490e] text-white text-xs font-semibold uppercase tracking-[0.2em] px-6 py-3 transition-colors cursor-pointer"
            >
              Try Again
            </button>
          </div>
        ) : filteredItems.length === 0 ? (
          /* Empty State */
          <div className="text-center bg-white border border-[#efe7dc] py-12 px-6 max-w-lg mx-auto">
            <p className="text-gray-600 text-sm sm:text-base mb-4">
              {activeCategory === "All"
                ? "No featured dishes have been added yet."
                : `No dishes found under "${activeCategory}" right now.`}
            </p>
            {activeCategory !== "All" ? (
              <button
                type="button"
                onClick={() => setActiveCategory("All")}
                className="border border-[#1a1a1a] text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white text-xs font-semibold uppercase tracking-[0.2em] px-6 py-3 transition-colors cursor-pointer"
              >
                Show All Dishes
              </button>
            ) : (
              <Link
                href="/addMenu"
                className="inline-block bg-[#d95816] hover:bg-[#be490e] text-white text-xs font-semibold uppercase tracking-[0.2em] px-6 py-3 transition-colors"
              >
                Add First Dish
              </Link>
            )}
          </div>
        ) : (
          /* 4-Column Editorial Card Grid */
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => (
                <motion.div
                  layout
                  key={item._id}
                  initial={{ opacity: 0, y: 28, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  whileHover={{ y: -8 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    y: { type: "spring", stiffness: 300, damping: 22 },
                  }}
                  className="bg-white border border-[#efe7dc] hover:border-[#d95816]/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group overflow-hidden"
                >
                  {/* Dish Image with gentle ambient breathing motion + hover zoom */}
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-100">
                    <motion.div
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{
                        duration: 6 + (index % 3),
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="relative w-full h-full"
                    >
                      <MenuImage
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      />
                    </motion.div>
                    {item.category && (
                      <span className="absolute top-3 left-3 bg-black/75 backdrop-blur-sm text-white text-[10px] font-semibold uppercase tracking-[0.18em] px-3 py-1">
                        {item.category}
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3
                        className={`${cormorant.className} text-2xl font-semibold text-[#1a1a1a] group-hover:text-[#d95816] transition-colors truncate`}
                      >
                        {item.name}
                      </h3>
                      <span
                        className={`${cormorant.className} text-xl font-bold text-[#d95816] shrink-0`}
                      >
                        {formatPrice(item.price)}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#666666] mt-2 leading-relaxed line-clamp-2 flex-1">
                      {item.description ||
                        "Freshly crafted by our chef with authentic ingredients."}
                    </p>

                    <div className="mt-5 pt-4 border-t border-gray-100">
                      <Link
                        href={`/menu/${item._id}`}
                        className="flex items-center justify-center gap-2 w-full border border-[#1a1a1a] text-[#1a1a1a] hover:bg-[#d95816] hover:border-[#d95816] hover:text-white text-[11px] font-semibold uppercase tracking-[0.2em] py-2.5 transition-all duration-300"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Bottom CTA */}
        <div className="mt-12 sm:mt-14 text-center">
          <Link
            href="/menu"
            className="inline-block bg-[#d95816] hover:bg-[#be490e] text-white text-xs font-semibold uppercase tracking-[0.2em] px-9 py-4 shadow-md transition-all duration-300 hover:-translate-y-0.5"
          >
            View All Menus
          </Link>
        </div>
      </div>
    </section>
  );
};

export default GetFeaturedMenu;
