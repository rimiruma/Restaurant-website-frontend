"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Cormorant_Garamond } from "next/font/google";
import { ZoomIn, X, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

import pizzaImg from "../../public/Images/hero-slide-pizza.jpg";
import burgerImg from "../../public/Images/hero-slide-burger.jpg";
import pastaImg from "../../public/Images/hero-slide-pasta.jpg";
import seafoodImg from "../../public/Images/special-seafood.jpg";
import dessertImg from "../../public/Images/special-dessert.jpg";
import drinkImg from "../../public/Images/special-drink.jpg";
import platterImg from "../../public/Images/popular-left.jpg";
import signatureImg from "../../public/Images/feature-signature.jpg";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const galleryDishes = [
  {
    name: "Wood-Fired Margherita Pizza",
    category: "Artisan Pizza",
    image: pizzaImg,
    spanClass: "col-span-2 row-span-2",
  },
  {
    name: "Truffle Brioche Burger",
    category: "Gourmet Grill",
    image: burgerImg,
    spanClass: "col-span-1 row-span-1",
  },
  {
    name: "Creamy Chicken Alfredo",
    category: "Handmade Pasta",
    image: pastaImg,
    spanClass: "col-span-1 row-span-1",
  },
  {
    name: "Herb Butter Prawns & Mussels",
    category: "Coastal Seafood",
    image: seafoodImg,
    spanClass: "col-span-1 row-span-1",
  },
  {
    name: "Dark Chocolate Terrine",
    category: "Patisserie",
    image: dessertImg,
    spanClass: "col-span-1 row-span-1",
  },
  {
    name: "Golden Sparkling Mocktail",
    category: "Signature Drinks",
    image: drinkImg,
    spanClass: "col-span-1 row-span-1",
  },
  {
    name: "Harbor Seafood & Chicken Platter",
    category: "Sharing Plates",
    image: platterImg,
    spanClass: "col-span-1 row-span-1",
  },
  {
    name: "Herb-Roasted Chicken Supreme",
    category: "Chef's Special",
    image: signatureImg,
    spanClass: "col-span-2 row-span-1",
  },
];

const FeaturedFoodsGallery = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + galleryDishes.length) % galleryDishes.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryDishes.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeDish = selectedIndex !== null ? galleryDishes[selectedIndex] : null;

  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14"
        >
          <div className="flex items-center justify-center gap-4 mb-3">
            <span className="h-px w-10 sm:w-16 bg-[#d95816]/60" />
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#d95816]">
              Culinary Gallery
            </span>
            <span className="h-px w-10 sm:w-16 bg-[#d95816]/60" />
          </div>

          <h2
            className={`${cormorant.className} text-4xl sm:text-5xl font-semibold text-[#1a1a1a] tracking-tight`}
          >
            Our Delicious Menu
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#555555] leading-relaxed">
            A visual glimpse into our kitchen&apos;s finest plates—click any
            dish to inspect it up close.
          </p>
        </motion.div>

        {/* Asymmetric Editorial Bento Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 auto-rows-[170px] sm:auto-rows-[210px] lg:auto-rows-[230px]">
          {galleryDishes.map((dish, index) => (
            <motion.button
              type="button"
              key={dish.name}
              onClick={() => setSelectedIndex(index)}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: index * 0.05 }}
              viewport={{ once: true, amount: 0.15 }}
              className={`${dish.spanClass} relative overflow-hidden group text-left cursor-pointer bg-gray-100 shadow-sm hover:shadow-xl transition-shadow duration-300`}
            >
              <Image
                src={dish.image}
                alt={dish.name}
                fill
                placeholder="blur"
                className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />

              {/* Dark Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-70 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Top-Right Zoom Icon */}
              <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-[#1a1a1a] flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-md">
                <ZoomIn className="w-4 h-4" />
              </span>

              {/* Bottom Caption */}
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 translate-y-1 sm:translate-y-3 group-hover:translate-y-0 sm:opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="block text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-orange-400">
                  {dish.category}
                </span>
                <p
                  className={`${cormorant.className} text-lg sm:text-2xl font-semibold text-white leading-tight mt-0.5`}
                >
                  {dish.name}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 sm:mt-14 text-center">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 border border-[#1a1a1a] text-[#1a1a1a] hover:bg-[#d95816] hover:border-[#d95816] hover:text-white text-xs font-semibold uppercase tracking-[0.2em] px-9 py-4 transition-all duration-300 group"
          >
            <span>Explore Full Menu</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {activeDish && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-[#141414] border border-white/15 overflow-hidden shadow-2xl"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close preview"
                className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-[#d95816] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Prev / Next Controls */}
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous dish"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-[#d95816] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next dish"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-[#d95816] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Full Preview Image */}
              <div className="relative w-full aspect-[16/10] bg-black">
                <Image
                  src={activeDish.image}
                  alt={activeDish.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Caption Bar */}
              <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 bg-[#141414] text-white">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-orange-400">
                    {activeDish.category}
                  </span>
                  <h3
                    className={`${cormorant.className} text-2xl sm:text-3xl font-semibold text-white`}
                  >
                    {activeDish.name}
                  </h3>
                </div>
                <Link
                  href="/menu"
                  onClick={closeLightbox}
                  className="bg-[#d95816] hover:bg-[#be490e] text-white text-xs font-semibold uppercase tracking-[0.18em] px-6 py-3 transition-colors"
                >
                  Order from Menu
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default FeaturedFoodsGallery;
