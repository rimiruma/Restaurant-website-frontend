"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Cormorant_Garamond } from "next/font/google";
import tastingImg from "../../public/Images/special-tasting.jpg";
import seafoodImg from "../../public/Images/special-seafood.jpg";
import dessertImg from "../../public/Images/special-dessert.jpg";
import drinkImg from "../../public/Images/special-drink.jpg";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const SpecialOfferSection = () => {
  return (
    <section className="w-full bg-[#0f0f0f] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 w-full">
        {/* Left Tall Feature: Tasting Menus */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.15 }}
          className="lg:col-span-5 relative min-h-[380px] sm:min-h-[460px] lg:h-[580px] overflow-hidden group"
        >
          <motion.div
            animate={{ scale: [1.02, 1.07, 1.02] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-full h-full"
          >
            <Image
              src={tastingImg}
              alt="New Tasting Menus"
              fill
              placeholder="blur"
              className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

          <div className="absolute bottom-7 left-6 sm:bottom-9 sm:left-8 z-10 text-white">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90 mb-2">
              Recommendations
            </p>
            <h2
              className={`${cormorant.className} text-2xl sm:text-3xl lg:text-4xl font-medium uppercase tracking-wide text-white`}
            >
              New Tasting Menus
            </h2>
            <Link
              href="/menu"
              className="inline-block mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white border-b border-[#d95816] pb-1 hover:text-orange-400 transition-colors"
            >
              Spring Specials
            </Link>
          </div>
        </motion.div>

        {/* Center 2x2 Mosaic Grid */}
        <div className="lg:col-span-4 grid grid-cols-2 grid-rows-2 min-h-[440px] sm:min-h-[520px] lg:h-[580px]">
          {/* Top-Left: Seafood Bowl Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true, amount: 0.15 }}
            className="relative min-h-[220px] overflow-hidden group"
          >
            <Image
              src={seafoodImg}
              alt="Seafood Delicacy"
              fill
              placeholder="blur"
              className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-black/15 group-hover:bg-black/0 transition-colors duration-500" />
          </motion.div>

          {/* Top-Right: Black Card - A La Carte */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true, amount: 0.15 }}
            className="bg-[#0f0f0f] flex flex-col items-center justify-center p-5 sm:p-6 text-center group hover:bg-[#161616] transition-colors duration-500"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d95816] mb-3">
              A La Carte
            </p>
            <h3
              className={`${cormorant.className} text-xl sm:text-2xl font-medium uppercase tracking-wide text-white leading-snug`}
            >
              View Full
              <br />
              Menus
            </h3>
            <Link
              href="/menu"
              className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white border-b border-[#d95816] pb-1 group-hover:text-orange-400 transition-colors"
            >
              Learn More
            </Link>
          </motion.div>

          {/* Bottom-Left: Black Card - Recipes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            viewport={{ once: true, amount: 0.15 }}
            className="bg-[#0f0f0f] flex flex-col items-center justify-center p-5 sm:p-6 text-center group hover:bg-[#161616] transition-colors duration-500"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d95816] mb-3">
              Recipes
            </p>
            <h3
              className={`${cormorant.className} text-xl sm:text-2xl font-medium uppercase tracking-wide text-white leading-snug`}
            >
              Our Chef&apos;s
              <br />
              Secrets
            </h3>
            <Link
              href="/aboutUs"
              className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white border-b border-[#d95816] pb-1 group-hover:text-orange-400 transition-colors"
            >
              Learn More
            </Link>
          </motion.div>

          {/* Bottom-Right: Chocolate Dessert Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true, amount: 0.15 }}
            className="relative min-h-[220px] overflow-hidden group"
          >
            <Image
              src={dessertImg}
              alt="Artisan Chocolate Dessert"
              fill
              placeholder="blur"
              className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-black/15 group-hover:bg-black/0 transition-colors duration-500" />
          </motion.div>
        </div>

        {/* Right Tall Feature: Drinks List */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          viewport={{ once: true, amount: 0.15 }}
          className="lg:col-span-3 relative min-h-[380px] sm:min-h-[460px] lg:h-[580px] overflow-hidden group"
        >
          <motion.div
            animate={{ scale: [1.02, 1.07, 1.02] }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="relative w-full h-full"
          >
            <Image
              src={drinkImg}
              alt="Signature Drinks List"
              fill
              placeholder="blur"
              className="object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
            />
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

          <div className="absolute bottom-7 right-6 sm:bottom-9 sm:right-8 z-10 text-right text-white">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90 mb-2">
              Drinks List
            </p>
            <h2
              className={`${cormorant.className} text-2xl sm:text-3xl lg:text-4xl font-medium uppercase tracking-wide text-white`}
            >
              Have a Drink
            </h2>
            <Link
              href="/menu"
              className="inline-block mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white border-b border-[#d95816] pb-1 hover:text-orange-400 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SpecialOfferSection;
