"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import { ChevronLeft, ChevronRight } from "lucide-react";
import heroBannerImg from "../../../public/Images/hero-banner.jpg";
import pizzaSlideImg from "../../../public/Images/hero-slide-pizza.jpg";
import burgerSlideImg from "../../../public/Images/hero-slide-burger.jpg";
import pastaSlideImg from "../../../public/Images/hero-slide-pasta.jpg";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const slides = [
  {
    id: 1,
    tag: "Signature Steak",
    eyebrow: "Welcome to TasteBite",
    titleLine1: "Delicious Food & Wonderful",
    titleLine2: "Eating Experience",
    subtitle: "We Serve Food, Harmony, & Laughter Since 1998",
    image: heroBannerImg,
    alt: "TasteBite Signature Gourmet Dish",
  },
  {
    id: 2,
    tag: "Wood-Fired Pizza",
    eyebrow: "Artisan Kitchen",
    titleLine1: "Hand-Stretched Crust &",
    titleLine2: "Fresh Garden Basil",
    subtitle: "Baked Fresh in Our Stone Oven with Imported Mozzarella",
    image: pizzaSlideImg,
    alt: "Wood-Fired Neapolitan Pizza",
  },
  {
    id: 3,
    tag: "Truffle Burger",
    eyebrow: "Gourmet Grill",
    titleLine1: "Juicy Prime Beef &",
    titleLine2: "Smoky Truffle Glaze",
    subtitle: "Handcrafted Burgers Served on Toasted Artisanal Brioche",
    image: burgerSlideImg,
    alt: "Gourmet Truffle Brioche Beef Burger",
  },
  {
    id: 4,
    tag: "Creamy Alfredo",
    eyebrow: "Chef's Pasta",
    titleLine1: "Rich Creamy Pasta &",
    titleLine2: "Herb-Seared Perfection",
    subtitle: "Crafted Daily with Aged Parmesan and Fresh Herbs",
    image: pastaSlideImg,
    alt: "Creamy Fettuccine Pasta Alfredo",
  },
];

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0.4,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? "-100%" : "100%",
    opacity: 0.4,
  }),
};

const Banner = () => {
  const [[currentIndex, direction], setSlideState] = useState([0, 1]);
  const [isPaused, setIsPaused] = useState(false);

  const goToSlide = useCallback((newIndex, dir) => {
    setSlideState([newIndex, dir]);
  }, []);

  const nextSlide = useCallback(() => {
    setSlideState(([prev]) => [(prev + 1) % slides.length, 1]);
  }, []);

  const prevSlide = useCallback(() => {
    setSlideState(([prev]) => [(prev - 1 + slides.length) % slides.length, -1]);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 4500);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const activeSlide = slides[currentIndex];

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full min-h-[620px] h-screen max-h-[900px] overflow-hidden flex flex-col justify-between bg-black"
    >
      {/* Animated 4-Slide Background Carousel */}
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={activeSlide.id}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "tween", duration: 0.85, ease: [0.22, 1, 0.36, 1] },
            opacity: { duration: 0.6 },
          }}
          className="absolute inset-0"
        >
          {/* Gentle continuous food pan & zoom motion */}
          <motion.div
            animate={{
              scale: [1.03, 1.1, 1.03],
              x: [-8, 8, -8],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative w-full h-full"
          >
            <Image
              src={activeSlide.image}
              alt={activeSlide.alt}
              fill
              priority={currentIndex === 0}
              placeholder="blur"
              className="object-cover object-center"
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Cinematic Warm Dark Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/65 via-black/40 to-black/80 pointer-events-none" />

      {/* Left / Right Slider Controls */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 items-center justify-center rounded-full border border-white/30 bg-black/35 text-white hover:bg-[#d95816] hover:border-[#d95816] transition-all duration-300 backdrop-blur-sm cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 items-center justify-center rounded-full border border-white/30 bg-black/35 text-white hover:bg-[#d95816] hover:border-[#d95816] transition-all duration-300 backdrop-blur-sm cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Centered Hero Content (padded at top for transparent Navbar) */}
      <div className="relative z-20 flex-1 flex items-center justify-center px-4 sm:px-14 lg:px-20 pt-24 sm:pt-28">
        <div className="max-w-4xl mx-auto text-center text-white">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              {/* Eyebrow with flanking lines */}
              <div className="flex items-center justify-center gap-3 sm:gap-5 mb-4 sm:mb-6">
                <span className="h-px w-8 sm:w-20 bg-white/60" />
                <span className="text-[11px] sm:text-xs md:text-sm font-medium uppercase tracking-[0.28em] text-white/95">
                  {activeSlide.eyebrow}
                </span>
                <span className="h-px w-8 sm:w-20 bg-white/60" />
              </div>

              {/* Editorial Serif Headline */}
              <h1
                className={`${cormorant.className} font-semibold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.55)]`}
              >
                {activeSlide.titleLine1}
                <br />
                {activeSlide.titleLine2}
              </h1>

              {/* Subtitle */}
              <p className="mt-4 sm:mt-6 text-sm sm:text-base md:text-lg text-gray-100/90 font-normal tracking-wide">
                {activeSlide.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Primary Action Button */}
          <div className="mt-8 sm:mt-10 flex items-center justify-center">
            <Link
              href="/menu"
              className="bg-[#d95816] hover:bg-[#be490e] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] px-9 py-4 rounded-none shadow-xl transition-all duration-300 hover:-translate-y-0.5"
            >
              View Full Menus
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom 4-Slide Selector Bar */}
      <div className="relative z-20 pb-5 sm:pb-7 px-4">
        <div className="max-w-3xl mx-auto flex items-center justify-center gap-2 sm:gap-4">
          {slides.map((slide, index) => {
            const isActive = index === currentIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(index, index > currentIndex ? 1 : -1)}
                aria-label={`Go to slide ${index + 1}: ${slide.tag}`}
                className="group flex flex-col items-center gap-1.5 cursor-pointer px-1 sm:px-2"
              >
                <span
                  className={`hidden md:block text-[11px] uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? "text-orange-400 font-semibold"
                      : "text-white/60 group-hover:text-white/90"
                  }`}
                >
                  0{index + 1} · {slide.tag}
                </span>
                <span className="relative block w-8 sm:w-16 md:w-28 h-[3px] rounded-full bg-white/25 overflow-hidden">
                  {isActive && (
                    <motion.span
                      key={`bar-${slide.id}-${isPaused}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: isPaused ? 0 : 4.5,
                        ease: "linear",
                      }}
                      style={{ transformOrigin: "left" }}
                      className="absolute inset-0 bg-[#d95816]"
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Banner;
