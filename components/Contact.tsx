"use client";

import { motion } from "framer-motion";
import { Headphones, MapPin, Globe } from "lucide-react";

export default function Contact() {
  return (
    <section className="py-24 px-6 lg:px-8 max-w-[1400px] mx-auto bg-white border-t border-gray-100">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-heading font-black mb-4 text-black tracking-tight">
          We're Here to <span className="text-blue-600">Help</span>
        </h2>
        <p className="text-gray-500 text-lg font-medium">Get in touch directly via phone or visit the store.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0 }}
          className="flex flex-col items-center bg-gray-50 rounded-[2rem] border border-gray-100 overflow-hidden hover:border-black hover:shadow-2xl transition-all duration-500 group relative"
        >
          {/* Image Header */}
          <div className="w-full h-48 overflow-hidden relative">
            <img src="/contact_phone_1772995963297.png" alt="Phone Contact" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-black/10" />
          </div>
          
          <div className="p-10 flex flex-col items-center text-center -mt-12 relative z-10 w-full h-full">
             <div className="w-16 h-16 rounded-2xl bg-white text-blue-600 flex items-center justify-center mb-6 shadow-xl border border-gray-100 group-hover:-translate-y-2 transition-transform duration-300">
               <Headphones className="w-8 h-8" />
             </div>
             <h3 className="text-2xl font-heading font-black mb-3 text-black">Direct Phone Line</h3>
             <p className="text-gray-500 mb-6 font-medium">Call us any day, from 10:00 AM to 9:00 PM.</p>
             <div className="mt-auto">
                <a href="tel:+919010211322" className="text-2xl font-black font-heading tracking-widest text-blue-600 hover:text-black transition-colors">9010211322</a>
             </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col items-center bg-gray-50 rounded-[2rem] border border-gray-100 overflow-hidden hover:border-black hover:shadow-2xl transition-all duration-500 group relative"
        >
          {/* Image Header */}
          <div className="w-full h-48 overflow-hidden relative">
            <img src="/trusted_local_store_ilike_1772995670943.png" alt="Store Location" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-black/10" />
          </div>
          
          <div className="p-10 flex flex-col items-center text-center -mt-12 relative z-10 w-full h-full">
             <div className="w-16 h-16 rounded-2xl bg-white text-emerald-600 flex items-center justify-center mb-6 shadow-xl border border-gray-100 group-hover:-translate-y-2 transition-transform duration-300">
               <MapPin className="w-8 h-8" />
             </div>
             <h3 className="text-2xl font-heading font-black mb-3 text-black">Our Main Store</h3>
             <p className="text-gray-500 mb-6 font-medium">Opposite Sahaja Children's Hospital, Laxminagar, Ramagundam</p>
             <div className="mt-auto">
                <span className="text-sm font-bold tracking-widest text-black bg-white block border border-gray-200 shadow-sm px-6 py-2 rounded-full">505209</span>
             </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col items-center bg-gray-50 rounded-[2rem] border border-gray-100 overflow-hidden hover:border-black hover:shadow-2xl transition-all duration-500 group relative"
        >
          {/* Image Header */}
          <div className="w-full h-48 overflow-hidden relative">
            <img src="/hero_electronics_store_1772991912932.png" alt="Service Areas" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-black/10" />
          </div>
          
          <div className="p-10 flex flex-col items-center text-center -mt-12 relative z-10 w-full h-full">
             <div className="w-16 h-16 rounded-2xl bg-white text-purple-600 flex items-center justify-center mb-6 shadow-xl border border-gray-100 group-hover:-translate-y-2 transition-transform duration-300">
               <Globe className="w-8 h-8" />
             </div>
             <h3 className="text-2xl font-heading font-black mb-3 text-black">Service Areas</h3>
             <p className="text-gray-500 font-medium mb-6">Serving the greater Ramagundam district with lightning speed.</p>
             <div className="flex flex-col items-center justify-center gap-3 mt-auto w-full">
               <span className="text-xs font-bold tracking-wider uppercase bg-white border border-gray-200 text-black px-4 py-2 rounded-full shadow-sm w-full text-center">Godavarikhani</span>
               <span className="text-xs font-bold tracking-wider uppercase bg-white border border-gray-200 text-black px-4 py-2 rounded-full shadow-sm w-full text-center">Mancherial</span>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
