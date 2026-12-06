"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Cormorant_Garamond } from "next/font/google";
import { ArrowRight } from "lucide-react";
import tableImg from "../../public/Images/philosophy-table.jpg";
import chefImg from "../../public/Images/philosophy-chef.jpg";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const FeaturedFoods = () => {
  return (
    <section className="w-full bg-[#fbf7f2] py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Side: Overlapping Editorial Dual-Photo Collage */}
          <div className="lg:col-span-7 relative flex items-end justify-center lg:justify-start">
            {/* Smaller Sunlit Bistro Table Photo (Tucked Left-Bottom) */}
            <motion.div
              initial={{ opacity: 0, x: -30, y: 30 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, amount: 0.2 }}
              className="relative z-10 w-[44%] sm:w-[40%] aspect-[3/4] -mr-[10%] sm:-mr-[8%] shadow-xl overflow-hidden group"
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-full h-full"
              >
                <Image
                  src={tableImg}
                  alt="Sunlit Outdoor Dining Table"
                  fill
                  placeholder="blur"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
            </motion.div>

            {/* Taller Main Chef Plating Photo (Overlapping Front-Right) */}
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.15 }}
              viewport={{ once: true, amount: 0.2 }}
              className="relative z-20 w-[66%] sm:w-[68%] aspect-[3/4] shadow-2xl overflow-hidden group border-l-4 border-[#fbf7f2]"
            >
              <motion.div
                animate={{ scale: [1, 1.04, 1] }}
                transition={{
                  duration: 11,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative w-full h-full"
              >
                <Image
                  src={chefImg}
                  alt="Chef Plating Fine Dining Dishes"
                  fill
                  placeholder="blur"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Right Side: Food Philosophy Content */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-4 mb-4">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#d95816]">
                Quality &amp; Balance
              </span>
              <span className="h-px w-16 sm:w-24 bg-[#d95816]/60" />
            </div>

            {/* Serif Headline */}
            <h2
              className={`${cormorant.className} text-4xl sm:text-5xl lg:text-[3.4rem] font-medium uppercase tracking-wide text-[#1a1a1a] leading-[1.1]`}
            >
              Our Food
              <br />
              Philosophy
            </h2>

            {/* Description */}
            <p className="mt-6 text-sm sm:text-base text-[#555555] leading-relaxed max-w-md">
              Simple and balanced. Our chefs bring together seasonal ingredients
              and specialties from around the world to craft a culinary
              experience full of warmth and surprising artistry.
            </p>

            {/* CTA Button */}
            <div className="mt-8">
              <Link
                href="/aboutUs"
                className="inline-flex items-center gap-2 bg-[#d95816] hover:bg-[#be490e] text-white text-xs font-semibold uppercase tracking-[0.2em] px-8 py-4 rounded-none shadow-sm transition-all duration-300 hover:-translate-y-0.5 group"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedFoods;
