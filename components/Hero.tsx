"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-24 pb-12 overflow-hidden px-6 lg:px-8 bg-white">
      {/* Background Graphic / Video */}
      <div className="absolute inset-0 z-0 bg-white overflow-hidden">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover object-[center_30%] scale-100"
        >
          <source src="/videos/owner.mp4" type="video/mp4" />
        </video>
        {/* Soft gradient from left side for readability, pure transparent everywhere else */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/70 to-transparent z-10 w-full md:w-2/3" />
      </div>

      <div className="relative z-20 max-w-[1400px] mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <h1 className="text-5xl lg:text-[5rem] font-bold font-heading leading-[1.1] tracking-tight text-black drop-shadow-md">
            Experience the <br />
            BEST <span className="text-blue-600 drop-shadow-sm">MOBILES</span> <br />
            Ever.
          </h1>
          <p className="text-xl text-gray-700 max-w-lg font-medium mb-2 leading-relaxed">
            The premium destination in Ramagundam and Godavarikhani for 100% brand new, factory-sealed smartphones.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a href="tel:+919010211322" className="flex items-center gap-3 bg-black text-white hover:bg-gray-800 px-8 py-4 rounded-full font-bold transition-transform hover:scale-105 shadow-xl whitespace-nowrap">
              <Phone className="w-5 h-5 fill-current" />
              Call 9010211322
            </a>
            <a href="https://wa.me/919010211322" target="_blank" rel="noreferrer" className="flex items-center gap-3 bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-full font-bold transition-transform hover:scale-105 shadow-xl whitespace-nowrap">
              <MessageCircle className="w-5 h-5 fill-current" />
              WhatsApp Us
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-6 sm:gap-10 mt-6 pt-8 border-t border-gray-200 w-full sm:w-fit justify-between sm:justify-start">
            <div className="text-center sm:text-left">
              <p className="text-2xl sm:text-3xl font-heading font-black text-black">100%</p>
              <p className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-widest font-semibold">Genuine Only</p>
            </div>
            <div className="text-center sm:text-left">
              <p className="text-2xl sm:text-3xl font-heading font-black text-black">EMI</p>
              <p className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-widest font-semibold">Available</p>
            </div>
            <div className="text-center sm:text-left">
              <p className="text-2xl sm:text-3xl font-heading font-black text-black">5<span className="text-xl">★</span></p>
              <p className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-widest font-semibold">Rated Store</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
