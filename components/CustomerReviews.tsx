"use client";

import { motion } from "framer-motion";
import { Play, Star } from "lucide-react";

export default function CustomerReviews() {
  const reviews = [
    { title: "Five Star Rating", label: "Happy Customer", src: "/videos/happy customer.mp4" },
    { title: "Perfect Service", label: "Client Review", src: "/videos/review.mp4" }
  ];

  return (
    <section id="reviews" className="py-24 px-6 lg:px-8 bg-black text-white rounded-3xl mx-4 my-10 max-w-[1400px] xl:mx-auto shadow-2xl">
      <div className="text-center mb-16 max-w-2xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-heading font-black mb-6">Real <span className="text-blue-500">Stories</span>. Real Trust.</h2>
        <p className="text-gray-400 text-lg leading-relaxed font-medium">
          See why we are Ramagundam & Godavarikhani's most trusted mobile destination since inception. Don't just take our word for it—listen to our family of happy customers.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
        {reviews.map((vid, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.2 }}
            className="flex flex-col gap-4"
          >
            <div className="relative aspect-[9/16] md:aspect-video rounded-[2rem] overflow-hidden bg-gray-900 border border-gray-800 shadow-xl group">
              <video 
                src={vid.src}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                controls
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
              />
              {/* Optional visually engaging pulsing overlay to show video plays automatically */}
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
            </div>
            
            <div className="flex items-center justify-between px-2">
              <div>
                <h4 className="text-2xl font-heading font-black text-white mb-1">{vid.title}</h4>
                <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">{vid.label}</p>
              </div>
              <div className="flex gap-1 text-yellow-500">
                <Star className="w-6 h-6 fill-current drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
                <Star className="w-6 h-6 fill-current drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
                <Star className="w-6 h-6 fill-current drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
                <Star className="w-6 h-6 fill-current drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
                <Star className="w-6 h-6 fill-current drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
