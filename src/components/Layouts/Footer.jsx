"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Cormorant_Garamond } from "next/font/google";
import toast from "react-hot-toast";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaEnvelope,
} from "react-icons/fa";
import { ArrowRight } from "lucide-react";
import reservationBg from "../../../public/Images/footer-reservation.jpg";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const Footer = () => {
  const [guests, setGuests] = useState("2 Persons");
  const [date, setDate] = useState("2026-12-07");
  const [time, setTime] = useState("7:00 pm");

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [agreedPolicy, setAgreedPolicy] = useState(false);

  const handleBookNow = (e) => {
    e.preventDefault();
    if (!date) {
      toast.error("Please select a reservation date.");
      return;
    }
    toast.success(`Table reserved for ${guests} on ${date} at ${time}!`);
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) {
      toast.error("Please enter your email address.");
      return;
    }
    if (!agreedPolicy) {
      toast.error("Please agree to the Privacy Policy first.");
      return;
    }
    toast.success("Subscribed! Welcome to TasteBite updates.");
    setNewsletterEmail("");
    setAgreedPolicy(false);
  };

  return (
    <footer className="w-full bg-[#0d0d10] text-gray-300">
      {/* Top Online Reservation Banner */}
      <div className="relative w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <Image
          src={reservationBg}
          alt="TasteBite Dining Room"
          fill
          placeholder="blur"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/65" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.2 }}
          className="relative z-10 max-w-4xl mx-auto text-center text-white"
        >
          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-4 mb-3">
            <span className="h-px w-10 sm:w-16 bg-[#d95816]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#d95816]">
              Online Reservation
            </span>
            <span className="h-px w-10 sm:w-16 bg-[#d95816]" />
          </div>

          <h2
            className={`${cormorant.className} text-4xl sm:text-5xl font-medium uppercase tracking-wide text-white`}
          >
            Book A Table
          </h2>

          {/* Inline Reservation Bar */}
          <form
            onSubmit={handleBookNow}
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-end max-w-3xl mx-auto"
          >
            <div className="text-left">
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                aria-label="Number of guests"
                className="w-full bg-transparent border-b border-white/40 focus:border-[#d95816] text-white text-sm py-2.5 focus:outline-none cursor-pointer"
              >
                <option value="1 Person" className="bg-[#141414] text-white">
                  1 Person
                </option>
                <option value="2 Persons" className="bg-[#141414] text-white">
                  2 Persons
                </option>
                <option value="4 Persons" className="bg-[#141414] text-white">
                  4 Persons
                </option>
                <option value="6 Persons" className="bg-[#141414] text-white">
                  6 Persons
                </option>
                <option value="8+ Persons" className="bg-[#141414] text-white">
                  8+ Persons
                </option>
              </select>
            </div>

            <div className="text-left">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                aria-label="Reservation date"
                className="w-full bg-transparent border-b border-white/40 focus:border-[#d95816] text-white text-sm py-2.5 focus:outline-none [color-scheme:dark]"
              />
            </div>

            <div className="text-left">
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                aria-label="Reservation time"
                className="w-full bg-transparent border-b border-white/40 focus:border-[#d95816] text-white text-sm py-2.5 focus:outline-none cursor-pointer"
              >
                <option value="12:00 pm" className="bg-[#141414] text-white">
                  12:00 pm
                </option>
                <option value="2:00 pm" className="bg-[#141414] text-white">
                  2:00 pm
                </option>
                <option value="6:00 pm" className="bg-[#141414] text-white">
                  6:00 pm
                </option>
                <option value="7:00 pm" className="bg-[#141414] text-white">
                  7:00 pm
                </option>
                <option value="9:00 pm" className="bg-[#141414] text-white">
                  9:00 pm
                </option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-[#d95816] hover:bg-[#be490e] text-white text-xs font-semibold uppercase tracking-[0.2em] py-3.5 px-6 transition-all duration-300 hover:-translate-y-0.5 shadow-lg cursor-pointer"
            >
              Book Now
            </button>
          </form>
        </motion.div>
      </div>

      {/* Main 4-Column Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
        {/* Column 1: Brand & Socials */}
        <div>
          <Link href="/" className="inline-block">
            <h3
              className={`${cormorant.className} text-3xl font-semibold text-white tracking-wide`}
            >
              Taste<span className="text-[#d95816]">.</span>Bite
            </h3>
          </Link>

          <p className="mt-4 text-sm text-gray-400 leading-relaxed">
            Delicious food, warm hospitality, and unforgettable dining moments.
            Every dish is handcrafted daily with fresh, authentic ingredients.
          </p>

          <div className="flex items-center gap-4 mt-6 text-gray-300">
            <SocialIcon label="Facebook">
              <FaFacebookF size={13} />
            </SocialIcon>
            <SocialIcon label="Twitter">
              <FaTwitter size={13} />
            </SocialIcon>
            <SocialIcon label="Instagram">
              <FaInstagram size={13} />
            </SocialIcon>
            <SocialIcon label="YouTube">
              <FaYoutube size={14} />
            </SocialIcon>
          </div>
        </div>

        {/* Column 2: Working Hours */}
        <div>
          <h4 className="text-white text-xs font-semibold uppercase tracking-[0.2em] mb-5">
            Working Hours
          </h4>
          <ul className="space-y-2.5 text-sm text-gray-400">
            <li className="flex justify-between gap-4">
              <span>Monday – Friday</span>
              <span className="text-gray-200">10:00 – 22:00</span>
            </li>
            <li className="flex justify-between gap-4">
              <span>Saturday</span>
              <span className="text-gray-200">11:00 – 23:00</span>
            </li>
            <li className="flex justify-between gap-4">
              <span>Sunday</span>
              <span className="text-gray-200">12:00 – 23:00</span>
            </li>
            <li className="flex justify-between gap-4 pt-2 text-xs text-gray-400">
              <span>* Happy Hour</span>
              <span className="text-[#d95816]">17:00 – 20:00</span>
            </li>
          </ul>
        </div>

        {/* Column 3: Our Address */}
        <div>
          <h4 className="text-white text-xs font-semibold uppercase tracking-[0.2em] mb-5">
            Our Address
          </h4>
          <ul className="space-y-3.5 text-sm text-gray-400">
            <li className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-[#d95816] mt-1 shrink-0" />
              <span>123 Delicious Street, Dhaka, Bangladesh</span>
            </li>
            <li className="flex items-center gap-3">
              <FaPhoneAlt className="text-[#d95816] shrink-0" />
              <a
                href="tel:+8801234567890"
                className="hover:text-white transition-colors"
              >
                +880 1234 567 890
              </a>
            </li>
            <li className="flex items-center gap-3">
              <FaEnvelope className="text-[#d95816] shrink-0" />
              <a
                href="mailto:contact@tastebite.com"
                className="hover:text-white transition-colors"
              >
                contact@tastebite.com
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div>
          <h4 className="text-white text-xs font-semibold uppercase tracking-[0.2em] mb-5">
            Newsletter
          </h4>
          <p className="text-sm text-gray-400 mb-4">
            Receive the latest news &amp; seasonal specials from us.
          </p>

          <form onSubmit={handleNewsletter}>
            <div className="flex items-center border-b border-white/25 focus-within:border-[#d95816] transition-colors">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Your Email Address"
                aria-label="Email address for newsletter"
                className="w-full bg-transparent py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="text-gray-300 hover:text-[#d95816] pl-2 py-2 transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <label className="mt-4 flex items-center gap-2 text-xs text-gray-400 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={agreedPolicy}
                onChange={(e) => setAgreedPolicy(e.target.checked)}
                className="checkbox checkbox-xs border-gray-500 checked:border-[#d95816] checked:bg-[#d95816] rounded-none"
              />
              <span>I agree to the Privacy Policy</span>
            </label>
          </form>
        </div>
      </div>

      {/* Bottom Copyright & Navigation Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>
            © {new Date().getFullYear()} TasteBite Restaurant. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6 uppercase tracking-[0.16em]">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <Link href="/menu" className="hover:text-white transition-colors">
              Menu
            </Link>
            <Link href="/aboutUs" className="hover:text-white transition-colors">
              About Us
            </Link>
            <Link
              href="/ContactUs"
              className="hover:text-white transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ children, label }) => (
  <a
    href="#"
    aria-label={label}
    onClick={(e) => e.preventDefault()}
    className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-gray-300 hover:bg-[#d95816] hover:border-[#d95816] hover:text-white hover:-translate-y-0.5 transition-all duration-300"
  >
    {children}
  </a>
);

export default Footer;
