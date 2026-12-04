"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Cormorant_Garamond } from "next/font/google";
import leftDishImg from "../../public/Images/popular-left.jpg";
import rightDiningImg from "../../public/Images/popular-right.jpg";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const PopularDishes = () => {
  return (
    <section className="relative w-full bg-white pt-16 sm:pt-20 lg:pt-24 pb-12 sm:pb-16 overflow-hidden">
      {/* Warm Ivory Top Backdrop so bottom of photos overlaps onto white */}
      <div className="absolute inset-x-0 top-0 h-[82%] bg-[#fbf7f2]" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Editorial Text + Landscape Platter Image */}
          <div className="lg:col-span-6 flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              {/* Eyebrow */}
              <div className="flex items-center gap-4 mb-5">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#d95816]">
                  Refresh Your Taste Buds
                </span>
                <span className="h-px w-16 sm:w-24 bg-[#d95816]/60" />
              </div>

              {/* Serif Headline */}
              <h2
                className={`${cormorant.className} text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold text-[#1a1a1a] leading-[1.1] tracking-tight`}
              >
                Enjoy An Exceptional
                <br />
                Journey of Taste
              </h2>

              {/* Description */}
              <p className="mt-6 text-[#555555] text-sm sm:text-base leading-relaxed max-w-md">
                We see our customers as invited guests to a party, and we are
                the hosts. It&apos;s our job every day to make every important
                aspect of the customer experience a little bit better.
              </p>

              {/* CTA Button */}
              <div className="mt-7">
                <Link
                  href="/menu"
                  className="inline-block bg-[#d95816] hover:bg-[#be490e] text-white text-xs font-semibold uppercase tracking-[0.2em] px-8 py-3.5 rounded-none shadow-sm transition-all duration-300 hover:-translate-y-0.5"
                >
                  Discover More
                </Link>
              </div>
            </motion.div>

            {/* Left Landscape Dish Photo */}
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
              className="mt-12 lg:mt-16 relative w-full aspect-[16/10] overflow-hidden shadow-lg group"
            >
              <Image
                src={leftDishImg}
                alt="Signature Grilled Platter"
                fill
                placeholder="blur"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
          </div>

          {/* Right Column: Tall Portrait Dining Experience Photo */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-6 lg:pt-20"
          >
            <div className="relative w-full aspect-[3/4] sm:aspect-[4/5] overflow-hidden shadow-xl group">
              <Image
                src={rightDiningImg}
                alt="TasteBite Dining Experience"
                fill
                placeholder="blur"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PopularDishes;
