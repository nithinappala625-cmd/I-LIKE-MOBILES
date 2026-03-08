"use client";

import { motion } from "framer-motion";

const brands = [
  "VIVO", "OPPO", "MOTOROLA", "REALME", "REDMI", "SAMSUNG", "APPLE", "ONEPLUS"
];

export default function BrandShowcase() {
  return (
    <section id="brands" className="py-8 border-y border-gray-100 bg-white overflow-hidden relative shadow-sm">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
      
      <div className="flex whitespace-nowrap">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 25,
          }}
          className="flex items-center gap-16 pr-16"
        >
          {[...brands, ...brands, ...brands].map((brand, i) => (
            <div key={`${brand}-${i}`} className="flex items-center gap-16 group cursor-default">
              <span className="text-2xl md:text-3xl font-heading font-black text-gray-300 transition-colors duration-300 hover:text-black">
                {brand}
              </span>
              <span className="text-gray-200 text-lg">✦</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
