"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Cormorant_Garamond } from "next/font/google";
import { Utensils, Sparkles, Clock, Star, ArrowRight } from "lucide-react";
import signatureImg from "../../public/Images/feature-signature.jpg";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const highlights = [
  {
    icon: Utensils,
    title: "Farm-Fresh Ingredients",
    desc: "Locally sourced produce & herbs picked daily.",
  },
  {
    icon: Sparkles,
    title: "Slow-Crafted Flavors",
    desc: "Signature saffron reduction & chef's spice blend.",
  },
  {
    icon: Clock,
    title: "Prepared to Order",
    desc: "Served piping hot straight from our kitchen.",
  },
];

const FeatureSection = () => {
  return (
    <section className="relative w-full bg-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Subtle Decorative Warm Glow */}
      <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#fbf7f2] blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-orange-50/70 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Top Centered Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center max-w-2xl mx-auto mb-14 lg:mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-3">
            <span className="h-px w-10 sm:w-16 bg-[#d95816]/60" />
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#d95816]">
              Chef&apos;s Recommendation
            </span>
            <span className="h-px w-10 sm:w-16 bg-[#d95816]/60" />
          </div>

          <h2
            className={`${cormorant.className} text-4xl sm:text-5xl font-semibold text-[#1a1a1a] tracking-tight`}
          >
            Taste the Difference
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#555555] leading-relaxed">
            Explore our chef&apos;s handpicked signature plate, crafted with
            timeless technique and authentic flavors to delight your senses.
          </p>
        </motion.div>

        {/* Main 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Content & Animated Highlights */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#d95816]">
                Signature Plate
              </span>
              <span className="h-px w-14 bg-[#d95816]/60" />
            </div>

            <h3
              className={`${cormorant.className} text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#1a1a1a] leading-[1.15]`}
            >
              Try Our Signature Dish Today
            </h3>

            <p className="mt-4 text-sm sm:text-base text-[#555555] leading-relaxed">
              Golden herb-roasted chicken supreme over silky saffron pasta
              ribbons, blistered cherry tomatoes, and rich pan jus—a true
              celebration of flavor and presentation.
            </p>

            {/* Staggered Micro-Highlights */}
            <div className="mt-8 space-y-4">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.12 * idx }}
                    viewport={{ once: true, amount: 0.2 }}
                    whileHover={{ x: 6 }}
                    className="flex items-start gap-4 p-3.5 bg-[#fbf7f2] border border-[#efe7dc] transition-colors hover:border-[#d95816]/40"
                  >
                    <div className="w-10 h-10 bg-white border border-[#efe7dc] flex items-center justify-center text-[#d95816] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[#1a1a1a]">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#666666] mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 bg-[#d95816] hover:bg-[#be490e] text-white text-xs font-semibold uppercase tracking-[0.2em] px-8 py-4 shadow-md transition-all duration-300 hover:-translate-y-0.5 group"
              >
                <span>Order Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/ContactUs"
                className="inline-block border border-[#1a1a1a] text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white text-xs font-semibold uppercase tracking-[0.2em] px-8 py-4 transition-all duration-300 hover:-translate-y-0.5"
              >
                Book a Table
              </Link>
            </div>
          </motion.div>

          {/* Right Layered Image Frame with Floating Badges */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-6 relative px-2 sm:px-6"
          >
            {/* Offset Decorative Editorial Frame */}
            <motion.div
              initial={{ opacity: 0, x: 12, y: 12 }}
              whileInView={{ opacity: 1, x: 16, y: 16 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="hidden sm:block absolute inset-4 border-2 border-[#d95816]/35 pointer-events-none"
            />

            {/* Main Photo Container */}
            <div className="relative w-full aspect-[4/3] overflow-hidden shadow-2xl group bg-gray-100">
              <motion.div
                animate={{ scale: [1, 1.06, 1] }}
                transition={{
                  duration: 11,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative w-full h-full"
              >
                <Image
                  src={signatureImg}
                  alt="TasteBite Chef Signature Dish"
                  fill
                  placeholder="blur"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Top-Right Floating Pill Badge */}
            <motion.div
              animate={{
                y: [0, -6, 0],
                rotate: [-2, 2, -2],
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -top-4 right-4 sm:right-2 bg-[#d95816] text-white px-4 py-2 shadow-lg"
            >
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em]">
                Fresh Daily
              </span>
            </motion.div>

            {/* Bottom-Left Floating Rating Card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-5 left-4 sm:left-0 bg-white/95 backdrop-blur-md border border-[#efe7dc] shadow-xl px-5 py-3.5 flex items-center gap-3.5"
            >
              <div className="w-10 h-10 bg-[#fbf7f2] border border-[#efe7dc] flex items-center justify-center text-[#d95816]">
                <Star className="w-5 h-5 fill-[#d95816]" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#1a1a1a] uppercase tracking-wider">
                  4.9 / 5 Rating
                </p>
                <p className="text-[11px] text-[#666666]">
                  Chef&apos;s #1 Signature Pick
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
