"use client";

import { motion } from "framer-motion";
import { Wallet, CreditCard, CheckCircle } from "lucide-react";

export default function EMISection() {
  return (
    <section id="finance" className="py-24 px-6 lg:px-8 max-w-[1400px] mx-auto relative bg-white">
      <div className="bg-gray-50 border border-gray-100 rounded-[2rem] p-10 lg:p-16 flex flex-col lg:flex-row gap-16 items-center overflow-hidden relative shadow-sm">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100 rounded-full blur-[100px] pointer-events-none" />

        <div className="flex-1 relative z-10 w-full">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl lg:text-5xl font-heading font-black mb-4 text-black tracking-tight">
              Simple <span className="text-blue-600">Financing</span>
            </h2>
            <h3 className="text-xl text-gray-500 font-semibold tracking-widest uppercase mb-8">
              Upgrade Now, Pay Later.
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed mb-8 max-w-xl font-medium">
              Dreaming of the latest smartphone? We offer instant EMI approvals with minimal documentation through India's leading financial institutions. Experience zero down payment options today.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-2xl px-6 py-4 shadow-sm hover:shadow-md transition-shadow">
                <Wallet className="text-blue-600 w-6 h-6" />
                <span className="font-bold text-gray-900">Bajaj Finserv EMI</span>
              </div>
              <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-2xl px-6 py-4 shadow-sm hover:shadow-md transition-shadow">
                <CreditCard className="text-purple-600 w-6 h-6" />
                <span className="font-bold text-gray-900">TVS Credit</span>
              </div>
            </div>

            <ul className="space-y-4 mb-8 text-black/80 font-semibold">
              <li className="flex items-center gap-3"><CheckCircle className="text-green-500 w-5 h-5"/> Zero processing fees on select models</li>
              <li className="flex items-center gap-3"><CheckCircle className="text-green-500 w-5 h-5"/> Instant 5-minute approval process</li>
              <li className="flex items-center gap-3"><CheckCircle className="text-green-500 w-5 h-5"/> Multiple card partners supported</li>
            </ul>

            <a href="https://wa.me/919010211322?text=I'm%20interested%20in%20knowing%20my%20EMI%20eligibility" target="_blank" rel="noreferrer" className="inline-block w-full sm:w-auto text-center bg-black text-white font-bold px-10 py-5 rounded-full hover:bg-gray-800 transition-colors shadow-xl">
              Check Eligibility Instantly
            </a>
          </motion.div>
        </div>

        <div className="flex-1 flex justify-center w-full relative z-10 lg:pl-10">
           <img 
              src="/i_like_mobiles_store_1772994973148.png" 
              alt="EMI Showcase" 
              className="w-full h-auto rounded-3xl shadow-2xl object-cover max-h-[500px]" 
           />
        </div>
      </div>
    </section>
  );
}
