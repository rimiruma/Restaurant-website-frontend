"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const COLUMN_CONFIG = [
  {
    key: "starters",
    eyebrow: "Fresh Taste Buds",
    title: "Starters",
    categories: ["salad", "sushi", "others", "starters", "starter", "appetizer"],
  },
  {
    key: "mains",
    eyebrow: "Top Rated Dishes",
    title: "Main Dishes",
    categories: ["pizza", "burger", "pasta", "main dishes", "main", "grill"],
  },
  {
    key: "beverage",
    eyebrow: "Drink & Wines",
    title: "Beverage",
    categories: ["drinks", "drink", "beverage", "beverages", "dessert", "desserts"],
  },
];

function formatPrice(price) {
  const num = Number(price);
  if (Number.isNaN(num)) return "$0";
  return Number.isInteger(num) ? `$${num}` : `$${num.toFixed(2)}`;
}

const MenuHighlights = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await fetch("/api/menu");
        const data = await res.json();
        setItems(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to fetch menu highlights:", error);
        setItems([]);
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  const groupedColumns = useMemo(() => {
    return COLUMN_CONFIG.map((col) => {
      const matched = items
        .filter((item) => {
          const cat = (item.category || "").toLowerCase().trim();
          return col.categories.includes(cat);
        })
        .slice(0, 4);

      return { ...col, items: matched };
    });
  }, [items]);

  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-14">
          {groupedColumns.map((col, colIndex) => (
            <motion.div
              key={col.key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: colIndex * 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              {/* Column Header */}
              <div className="text-center mb-10">
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#d95816]">
                  {col.eyebrow}
                </p>
                <h2
                  className={`${cormorant.className} text-3xl sm:text-4xl font-medium uppercase tracking-wide text-[#1a1a1a] mt-2`}
                >
                  {col.title}
                </h2>
              </div>

              {/* Menu Items List */}
              {loading ? (
                <div className="space-y-6">
                  {[1, 2, 3, 4].map((skeleton) => (
                    <div key={skeleton} className="animate-pulse space-y-2">
                      <div className="h-5 bg-gray-100 rounded w-3/4" />
                      <div className="h-3 bg-gray-100 rounded w-full" />
                    </div>
                  ))}
                </div>
              ) : col.items.length === 0 ? (
                <p className="text-center text-sm text-gray-400 italic py-6">
                  No items added in {col.title} yet.
                </p>
              ) : (
                <ul className="space-y-7">
                  {col.items.map((item) => (
                    <li key={item._id}>
                      <Link
                        href={`/menu/${item._id}`}
                        className="group block"
                      >
                        <div className="flex items-baseline gap-3">
                          <h3
                            className={`${cormorant.className} text-xl font-semibold text-[#1a1a1a] group-hover:text-[#d95816] transition-colors truncate`}
                          >
                            {item.name}
                          </h3>
                          <span className="flex-1 h-px bg-gray-200 min-w-[20px]" />
                          <span
                            className={`${cormorant.className} text-xl font-medium text-[#1a1a1a] shrink-0`}
                          >
                            {formatPrice(item.price)}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#777777] mt-1 leading-relaxed line-clamp-2">
                          {item.description || item.category}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom Outlined Action Buttons */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/menu"
            className="border border-[#1a1a1a] text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white text-xs font-semibold uppercase tracking-[0.2em] px-8 py-3.5 rounded-none transition-all duration-300"
          >
            Browse Menus
          </Link>
          <Link
            href="/menu"
            className="border border-[#1a1a1a] text-[#1a1a1a] hover:bg-[#d95816] hover:border-[#d95816] hover:text-white text-xs font-semibold uppercase tracking-[0.2em] px-8 py-3.5 rounded-none transition-all duration-300"
          >
            Order Online
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MenuHighlights;
