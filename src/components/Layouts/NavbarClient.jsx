"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Cormorant_Garamond } from "next/font/google";
import { MapPin, Phone, Mail, Menu, X } from "lucide-react";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export default function NavbarClient({ session, signOutAction }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Menus" },
    { href: "/aboutUs", label: "About Us" },
    { href: "/ContactUs", label: "Contact" },
    ...(session
      ? [
          { href: "/addMenu", label: "Add Menu" },
          { href: "/manage-items", label: "Manage" },
        ]
      : []),
  ];

  const solidHeader = !isHome || isScrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          solidHeader
            ? "bg-[#0d0d10]/95 backdrop-blur-md border-b border-white/10 shadow-lg"
            : "bg-gradient-to-b from-black/70 via-black/35 to-transparent"
        }`}
      >
        {/* Top Info Strip (shown cleanly at top of Home hero) */}
        {isHome && !isScrolled && (
          <div className="border-b border-white/15">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-white/90">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#d95816] shrink-0" />
                <span>123 Delicious Street, Dhaka, Bangladesh</span>
              </div>

              <div className="flex items-center gap-5">
                <a
                  href="tel:+8801234567890"
                  className="flex items-center gap-1.5 hover:text-orange-400 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#d95816] shrink-0" />
                  <span>+880 1234 567 890</span>
                </a>
                <a
                  href="mailto:contact@tastebite.com"
                  className="hidden sm:flex items-center gap-1.5 hover:text-orange-400 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#d95816] shrink-0" />
                  <span>contact@tastebite.com</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Main Navigation Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-[72px] flex items-center justify-between gap-4">
          {/* Signature Script Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group shrink-0"
            onClick={() => setMobileOpen(false)}
          >
            <span
              className={`${cormorant.className} italic font-semibold text-3xl sm:text-4xl text-white tracking-wide group-hover:text-orange-400 transition-colors`}
            >
              TasteBite<span className="text-[#d95816]">.</span>
            </span>
          </Link>

          {/* Desktop Center/Right Nav Links */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-[11px] font-semibold uppercase tracking-[0.2em] py-1.5 transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#d95816]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <Link
              href="/ContactUs"
              className="border border-white/85 hover:bg-white hover:text-[#1a1a1a] text-white text-[11px] font-semibold uppercase tracking-[0.2em] px-5 py-2.5 transition-all duration-300"
            >
              Find a Table
            </Link>

            {!session ? (
              <Link
                href="/login"
                className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85 hover:text-[#d95816] transition-colors px-2 py-2"
              >
                Login
              </Link>
            ) : (
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-orange-300 max-w-[110px] truncate">
                  {session.user?.name || "Chef"}
                </span>
                <form action={signOutAction}>
                  <button
                    type="submit"
                    className="bg-[#d95816] hover:bg-[#be490e] text-white text-[11px] font-semibold uppercase tracking-[0.16em] px-4 py-2 transition-colors cursor-pointer"
                  >
                    Logout
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-3">
            <Link
              href="/ContactUs"
              className="hidden sm:inline-block border border-white/80 text-white text-[10px] font-semibold uppercase tracking-[0.18em] px-3.5 py-2"
            >
              Find a Table
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="text-white p-2 hover:text-orange-400 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden bg-[#0d0d10]/95 backdrop-blur-md border-t border-white/10 overflow-hidden"
            >
              <div className="px-6 py-5 space-y-3">
                {navLinks.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block py-2 text-xs font-semibold uppercase tracking-[0.2em] border-b border-white/10 ${
                        isActive ? "text-[#d95816]" : "text-white/90"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}

                <div className="pt-3 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href="/ContactUs"
                    onClick={() => setMobileOpen(false)}
                    className="border border-white/80 text-white text-[11px] font-semibold uppercase tracking-[0.18em] px-4 py-2.5"
                  >
                    Find a Table
                  </Link>

                  {!session ? (
                    <Link
                      href="/login"
                      onClick={() => setMobileOpen(false)}
                      className="bg-[#d95816] text-white text-[11px] font-semibold uppercase tracking-[0.18em] px-5 py-2.5"
                    >
                      Login
                    </Link>
                  ) : (
                    <form action={signOutAction}>
                      <button
                        type="submit"
                        onClick={() => setMobileOpen(false)}
                        className="bg-[#d95816] text-white text-[11px] font-semibold uppercase tracking-[0.18em] px-5 py-2.5 cursor-pointer"
                      >
                        Logout
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Spacer only on inner pages so content starts cleanly below solid navbar */}
      {!isHome && <div className="h-[72px]" />}
    </>
  );
}
