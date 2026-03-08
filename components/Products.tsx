"use client";

import { motion } from "framer-motion";

const mobiles = [
  {
    brand: "Vivo",
    model: "V60 Series",
    label: "Super Deals",
    img: "/vivo_v60_1772994403947.png"
  },
  {
    brand: "Oppo",
    model: "F31",
    label: "Trendsetter",
    img: "/oppo_f31_1772994386958.png"
  },
  {
    brand: "Oppo",
    model: "Reno Series",
    label: "Portrait Expert",
    img: "/oppo_f31_1772994386958.png"
  },
  {
    brand: "Samsung",
    model: "All Flagships",
    label: "Galaxy AI",
    img: "/samsung_models_1772994366577.png"
  },
  {
    brand: "Realme",
    model: "All Pro Models",
    label: "Performance",
    img: "/realme_models_1772994349229.png"
  },
  {
    brand: "Redmi",
    model: "Note Series",
    label: "Budget King",
    img: "/products_hero_1772992429342.png" // Backup fallback
  }
];

export default function Products() {
  return (
    <section id="products" className="py-24 px-6 lg:px-8 max-w-[1400px] mx-auto bg-white border-t border-gray-200">
      <div className="mb-16 flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
           <span className="text-sm font-bold uppercase tracking-widest text-blue-600 mb-6 block bg-blue-50 w-fit px-4 py-1.5 rounded-full">Explore The Range</span>
           <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-gray-900 mb-2">
             Brand New <span className="text-blue-600">Smartphones</span>
           </h2>
           <p className="text-gray-600 text-lg font-medium">100% Genuine, Sealed Box Devices.</p>
        </div>
        <div className="bg-green-50 px-6 py-3 rounded-2xl border border-green-100 flex items-center gap-4">
           <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
           </span>
           <span className="font-extrabold text-green-800 tracking-wide">Prices Starting From ₹10,000/-</span>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {mobiles.map((item, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="group cursor-pointer bg-gray-50 rounded-3xl p-8 border border-gray-100 hover:border-black transition-all hover:shadow-2xl flex flex-col items-center text-center relative overflow-hidden"
          >
            {/* Soft decorative background element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-blue-100/50 rounded-full blur-3xl pointer-events-none group-hover:bg-blue-200 transition-colors" />

            <div className="relative z-10 w-full mb-6">
               <span className="text-xs font-bold uppercase tracking-widest text-gray-500 tracking-wider">
                  {item.brand}
               </span>
               <h3 className="text-2xl font-heading font-black text-gray-900 mb-1">{item.model}</h3>
               <span className="text-xs font-bold px-3 py-1 bg-white border border-gray-200 rounded-full text-blue-600">{item.label}</span>
            </div>

            <div className="relative w-full h-64 flex items-center justify-center z-10 group-hover:scale-110 transition-transform duration-700">
               <img src={item.img} alt={item.model} className="max-h-full max-w-full object-contain filter drop-shadow-2xl" />
            </div>

            <div className="mt-8 relative z-10 w-full">
               <a href="tel:+919010211322" className="block w-full text-center bg-white border border-gray-200 text-black font-extrabold uppercase tracking-widest text-sm py-4 rounded-xl group-hover:bg-black group-hover:text-white transition-colors">
                  Check Current Price
               </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
