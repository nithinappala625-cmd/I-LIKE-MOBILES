"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Brands", href: "#brands" },
    { name: "New Arrivals", href: "#recent-launches" },
    { name: "Mobiles", href: "#products" },
    { name: "EMI Options", href: "#finance" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "glass-nav py-3" : "bg-white/95 backdrop-blur-xl py-5 border-b border-gray-100"}`}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-8 flex justify-between items-center">
        {/* Logo */}
        <Link href="#" className="flex items-center gap-3">
          <div className="w-16 h-16 rounded-full overflow-hidden border border-gray-200 shadow-sm shrink-0 flex items-center justify-center bg-white">
            <img 
              src="/logo.jpeg" 
              alt="I LIKE MOBILES Logo" 
              className="w-[120%] h-[120%] object-cover scale-[1.2] origin-center" 
            />
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="text-xl font-heading font-extrabold text-gray-900 tracking-tight leading-none">
              I LIKE MOBILES
            </span>
            <span className="text-[10px] font-bold text-gray-500 tracking-widest uppercase">
              Godavarikhani
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex gap-8 items-center">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} className="text-sm font-bold text-gray-600 hover:text-black uppercase tracking-wider transition-colors relative group">
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black transition-all group-hover:w-full"></span>
            </Link>
          ))}
        </div>

        {/* Call CTA & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <a href="tel:+919010211322" className="hidden md:flex items-center gap-2 bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-full font-bold transition-all shadow-md hover:-translate-y-1">
            <Phone className="w-4 h-4" />
            <span className="text-sm uppercase tracking-widest">Speak to us</span>
          </a>
          <button 
            className="lg:hidden text-gray-900 bg-gray-100 p-2 rounded-lg"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-2xl flex flex-col items-center py-8 gap-6 lg:hidden border-t border-gray-100"
          >
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} className="text-lg font-bold text-gray-900 uppercase tracking-widest" onClick={() => setMobileMenuOpen(false)}>
                {link.name}
              </Link>
            ))}
            <a href="tel:+919010211322" className="flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full font-bold mt-4 shadow-xl">
              <Phone className="w-5 h-5" />
              Call 9010211322
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
