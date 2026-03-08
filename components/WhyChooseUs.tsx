"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Rocket, BadgeCheck, Store, Percent } from "lucide-react";

const reasons = [
  { icon: ShieldCheck, title: "100% Genuine New Mobiles", desc: "No used or repaired units. Only factory sealed new devices." },
  { icon: Rocket, title: "Latest Smartphone Models", desc: "The newest tech hits our shelves the moment it launches." },
  { icon: BadgeCheck, title: "Easy EMI Finance Options", desc: "Take it home today, pay in easy monthly installments." },
];

const highlights = [
  { icon: Store, title: "Trusted Local Retail Store", desc: "Proudly serving Laxminagar, Ramagundam for years.", img: "/trusted_local_store_ilike_1772995670943.png" },
  { icon: Percent, title: "Best Deals and Prices", desc: "Competitive pricing matching online sales with local trust.", img: "/why_best_deals_1772995404059.png" }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 px-6 lg:px-8 max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-16 overflow-hidden bg-white border-t border-gray-100">
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex-[0.8]"
      >
        <span className="text-sm font-bold uppercase tracking-widest text-blue-600 mb-6 block bg-blue-50 w-fit px-4 py-1.5 rounded-full">Our Promise</span>
        <h2 className="text-4xl md:text-5xl font-heading font-black mb-6 text-black tracking-tight leading-none bg-white">
          Why We Stand <br /> <span className="text-blue-600">Apart.</span>
        </h2>
        <p className="text-gray-600 text-lg mb-10 max-w-lg font-medium leading-relaxed">
          We deliver an elite purchasing experience combining the best online prices with local, hands-on trust and post-sales support.
        </p>

        <ul className="space-y-6">
          {reasons.map((item, idx) => (
            <li key={idx} className="flex gap-6 items-center group">
              <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0 group-hover:border-black group-hover:bg-black transition-colors">
                <item.icon className="w-6 h-6 text-black group-hover:text-white transition-colors" />
              </div>
              <div>
                <h4 className="font-heading font-extrabold text-xl text-black">{item.title}</h4>
                <p className="text-gray-500 text-sm font-medium mt-1">{item.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex-[1.2] flex flex-col gap-6 h-full"
      >
        <div className="grid sm:grid-cols-2 gap-6 h-full lg:min-h-[500px]">
          {highlights.map((item, idx) => (
            <div key={idx} className="bg-gray-50 rounded-3xl relative overflow-hidden flex flex-col justify-end text-left shadow-sm group">
              <div className="absolute inset-0">
                 <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
              </div>
              
              <div className="relative z-10 p-10 flex flex-col justify-end h-full mt-32 sm:min-h-[350px]">
                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center mb-6">
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h4 className="font-heading font-black text-2xl text-white mb-2 leading-tight">{item.title}</h4>
                <p className="text-gray-200 font-medium text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
