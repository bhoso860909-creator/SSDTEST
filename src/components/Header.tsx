/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Menu, X, Globe, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { NAV_LINKS } from "../data";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        id="app-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#fdf9f0]/95 backdrop-blur-md shadow-sm border-b border-[#ece8df] py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo & Emblem */}
            <a href="#" className="flex items-center space-x-3 group">
              <div className="relative w-10 h-10 flex items-center justify-center bg-[#442a22] rounded-full border border-[#944a00]/30 shadow-inner group-hover:scale-105 transition-transform duration-300">
                {/* SVG Bread Icon */}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className="w-5 h-5 text-[#fdf9f0]"
                  strokeWidth="1.5"
                >
                  <path
                    d="M17.5 13.5C20.5 13.5 21 16.5 20.5 18C20 19.5 18.5 20 16.5 20C12.5 20 11.5 20 7.5 20C5.5 20 4 19.5 3.5 18C3 16.5 3.5 13.5 6.5 13.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 4C9 4 5 5.5 4 8C3 10.5 4.5 12.5 7.5 12.5M12 4C15 4 19 5.5 20 8C21 10.5 19.5 12.5 16.5 12.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path d="M7 11.5L9 16.5M10 11L11.5 16M14 11L12.5 16M17 11.5L15 16.5" strokeLinecap="round" />
                </svg>
                {/* Tiny circular detail */}
                <span className="absolute inset-0 rounded-full border border-[#fdf9f0]/10 scale-90"></span>
              </div>
              <div className="flex flex-col">
                <span
                  className={`font-serif text-lg font-bold tracking-tight transition-colors duration-300 ${
                    isScrolled ? "text-[#442a22]" : "text-neutral-900"
                  }`}
                >
                  기억하는 성심당
                </span>
                <span className="text-[9px] font-sans text-[#827470] tracking-widest font-medium uppercase -mt-1 scale-90 origin-left">
                  Sungsimdang Archive
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-10">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`font-sans font-medium text-sm tracking-wide relative py-1 transition-colors duration-300 hover:text-[#944a00] ${
                    isScrolled ? "text-[#504441]" : "text-neutral-800"
                  }`}
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#944a00] transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </nav>

            {/* Desktop Call To Action Button */}
            <div className="hidden md:flex items-center space-x-4">
              <a
                href="#visit-us"
                className={`flex items-center space-x-1 font-sans text-xs font-semibold px-3 py-1.5 rounded border transition-all duration-300 ${
                  isScrolled
                    ? "border-[#ece8df] text-[#504441] hover:bg-[#f1eee5]"
                    : "border-neutral-300 text-neutral-800 hover:bg-white/10"
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Visit Us</span>
              </a>
              <button
                id="header-shop-btn"
                onClick={() => {
                  alert("성심당 공식 온라인 쇼핑몰(밀밭포토)로 연결됩니다. (데모 페이지 링크)");
                }}
                className="flex items-center space-x-2 bg-[#1c1c17] hover:bg-[#442a22] text-[#fdf9f0] px-4 py-2 rounded-lg text-xs font-semibold tracking-wider transition-colors duration-300 shadow-sm"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Online Shop</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-3">
              <button
                id="mobile-shop-btn"
                onClick={() => {
                  alert("성심당 온라인 쇼핑몰(밀밭포토)로 연결됩니다.");
                }}
                className="p-2 text-[#442a22] hover:bg-[#f1eee5] rounded-full transition-colors"
                aria-label="Online Shop"
              >
                <ShoppingBag className="w-5 h-5" />
              </button>
              <button
                id="mobile-menu-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-[#442a22] hover:bg-[#f1eee5] rounded-full transition-colors"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-0 z-45 bg-[#fdf9f0] pt-24 pb-8 px-6 shadow-xl border-b border-[#ece8df] md:hidden"
          >
            <nav className="flex flex-col space-y-5 mb-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-sans font-semibold text-lg text-[#442a22] hover:text-[#944a00] border-b border-[#ece8df] pb-2 transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="flex flex-col space-y-3">
              <button
                id="mobile-drawer-shop"
                onClick={() => {
                  setMobileMenuOpen(false);
                  alert("성심당 공식 온라인몰로 이동합니다.");
                }}
                className="w-full flex items-center justify-center space-x-2 bg-[#442a22] text-[#fdf9f0] py-3 rounded-lg text-sm font-semibold tracking-wider hover:bg-[#1c1c17] transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Online Shop</span>
              </button>
              <a
                href="#visit-us"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center border border-[#827470] text-[#442a22] py-2.5 rounded-lg text-sm font-semibold hover:bg-[#ece8df] transition-colors"
              >
                매장 위치 안내 (Visit Us)
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
