"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation, Phone, Mail } from "lucide-react";

export default function StoreLocation() {
  return (
    <section id="contact" className="py-24 px-6 lg:px-8 max-w-[1400px] mx-auto border-t border-gray-200 bg-white">
      <div className="mb-16 flex flex-col md:flex-row justify-between items-end">
        <div>
          <h2 className="text-4xl md:text-5xl font-heading font-black mb-2 text-black tracking-tight drop-shadow-sm">
            Find <span className="text-blue-600">Us</span>
          </h2>
          <p className="text-gray-500 font-medium text-lg">Your next device is waiting in Ramagundam.</p>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-gray-50 rounded-[2rem] border border-gray-100 grid lg:grid-cols-2 overflow-hidden shadow-xl"
      >
        <div className="p-10 md:p-14 flex flex-col justify-center bg-white border-b lg:border-b-0 lg:border-r border-gray-100">
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8">
            <MapPin className="w-8 h-8" />
          </div>
          
          <h3 className="text-3xl font-heading font-black text-black mb-6">I LIKE MOBILES Showroom</h3>
          
          <address className="not-italic text-gray-600 text-lg leading-relaxed mb-8 border-l-4 border-black pl-5 font-medium">
            <strong className="text-black font-extrabold text-xl">Opp: Sahaja Children’s Hospital</strong><br />
            Laxminagar, Ramagundam<br />
            Telangana, India – 505209
          </address>

          <div className="flex flex-col gap-4 mb-10">
             <div className="flex items-center gap-3 text-gray-700 font-semibold"><Phone className="w-5 h-5 text-black" /> 9010211322</div>
             <div className="flex items-center gap-3 text-gray-700 font-semibold"><Mail className="w-5 h-5 text-black" /> Contact In-Store</div>
          </div>

          <a href="https://maps.app.goo.gl/Z9J9w8mH74tPjHwLA" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 bg-black hover:bg-blue-600 text-white px-8 py-4 rounded-full font-bold transition-colors w-fit shadow-md">
            <Navigation className="w-5 h-5" />
            Get Directions
          </a>
        </div>
        
        <div className="h-[400px] lg:h-[600px] w-full bg-gray-200 relative overflow-hidden">
          {/* Actual Google Maps iframe pointing generally towards Ramagundam / Sahaja hospital */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15197.6698144078!2d79.44477835!3d18.7618585!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a32ccaf2441edc5%3A0xe6736dd6f02213d2!2sLaxmi%20Nagar%2C%20Ramagundam%2C%20Telangana%20505209!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0, position: 'absolute', top: 0, left: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="filter grayscale saturate-150 contrast-100 hover:filter-none transition-all duration-700"
          ></iframe>
        </div>
      </motion.div>
    </section>
  );
}
