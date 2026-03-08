"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const launches = [
  { name: "iPhone 15 Pro Max", tag: "Latest Arrival", img: "/iphone_15_pro_max_1772995324418.png" },
  { name: "Samsung Galaxy S24 Ultra", tag: "AI Camera King", img: "/samsung_s24_ultra_1772995339843.png" },
  { name: "Vivo X100 Pro", tag: "Zeiss Optics", img: "/vivo_x100_pro_1772995356037.png" },
  { name: "OnePlus 12", tag: "Performance Beast", img: "/oneplus_12_1772995371691.png" }
];

export default function RecentLaunches() {
  return (
    <section id="recent-launches" className="py-24 px-6 lg:px-8 max-w-[1400px] mx-auto bg-[#f9f9fb]">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-gray-200 pb-8">
        <div>
          <h2 className="text-4xl lg:text-5xl font-heading font-black text-gray-900 tracking-tight leading-none mb-4">
            Recent <span className="text-blue-600">Launches</span>
          </h2>
          <p className="text-gray-600 text-lg">Be the first to hold the future. Latest models restocked weekly.</p>
        </div>
        <a href="tel:+919010211322" className="mt-6 md:mt-0 flex items-center gap-2 font-semibold text-blue-600 hover:text-black transition-colors group">
          Book Yours Now
          <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {launches.map((item, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="group cursor-pointer relative h-full"
          >
            {/* Minimal card design Apple/Samsung style */}
            <div className="bg-white border hover:border-black transition-colors border-gray-100 rounded-3xl p-8 flex flex-col items-center justify-between text-center shadow-sm hover:shadow-xl hover:-translate-y-2 transform duration-300 h-full">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-6 bg-blue-50 px-3 py-1 rounded-full">{item.tag}</span>
              
              <div className="h-48 w-full flex items-center justify-center mb-6">
                <img src={item.img} alt={item.name} className="max-h-full max-w-full object-contain filter drop-shadow-lg group-hover:scale-110 transition-transform duration-500" />
              </div>

              <h3 className="text-xl font-heading font-extrabold text-gray-900 mb-4">{item.name}</h3>
              <p className="text-sm text-gray-500 font-medium pb-2 border-b border-gray-200 group-hover:border-black transition-colors w-16 group-hover:w-full duration-300"></p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
