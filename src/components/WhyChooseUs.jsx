"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Cormorant_Garamond } from "next/font/google";
import { ArrowRight } from "lucide-react";
import hospitalityImg from "../../public/Images/special-drink.jpg";
import dishImg from "../../public/Images/visit-dish.jpg";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const WhyChooseUs = () => {
  return (
    <section className="w-full bg-[#fbf7f2] py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side: Right-Aligned Visit Our Restaurant Content */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5 text-center lg:text-right"
          >
            {/* Eyebrow */}
            <div className="flex items-center justify-center lg:justify-end gap-4 mb-4">
              <span className="h-px w-16 sm:w-20 bg-[#d95816]/60" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#d95816]">
                Right Here Waiting
              </span>
            </div>

            {/* Serif Headline */}
            <h2
              className={`${cormorant.className} text-4xl sm:text-5xl font-medium uppercase tracking-wide text-[#1a1a1a] leading-[1.1]`}
            >
              Visit Our
              <br />
              Restaurant
            </h2>

            {/* Address & Contact Info */}
            <div className="mt-5 text-sm sm:text-base text-[#555555] leading-relaxed max-w-md mx-auto lg:ml-auto lg:mr-0 space-y-1.5">
              <p>
                We see our customers as invited guests to a party, and we are
                the hosts. 123 Delicious Street, Dhaka, Bangladesh
              </p>
              <p>
                M:{" "}
                <a
                  href="mailto:contact@tastebite.com"
                  className="hover:text-[#d95816] transition-colors"
                >
                  contact@tastebite.com
                </a>
              </p>
              <p>
                T:{" "}
                <a
                  href="tel:+8801234567890"
                  className="hover:text-[#d95816] transition-colors"
                >
                  +880 1234 567 890
                </a>
              </p>
            </div>

            {/* CTA Button */}
            <div className="mt-7">
              <Link
                href="/ContactUs"
                className="inline-flex items-center gap-2 bg-[#d95816] hover:bg-[#be490e] text-white text-xs font-semibold uppercase tracking-[0.2em] px-8 py-4 rounded-none shadow-sm transition-all duration-300 hover:-translate-y-0.5 group"
              >
                <span>Get Directions</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>

          {/* Right Side: Dual Editorial Vertical Photos */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-6 items-center">
            {/* Tall Hospitality Photo */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
              className="relative w-full aspect-[3/4] overflow-hidden shadow-xl group bg-gray-100"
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
                  src={hospitalityImg}
                  alt="Warm Hospitality at TasteBite"
                  fill
                  placeholder="blur"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
            </motion.div>

            {/* Offset Overhead Dish Photo */}
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true, amount: 0.2 }}
              className="relative w-full aspect-[4/5] mt-6 sm:mt-10 overflow-hidden shadow-xl group bg-gray-100"
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative w-full h-full"
              >
                <Image
                  src={dishImg}
                  alt="Artisanal Dish Served Fresh"
                  fill
                  placeholder="blur"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
