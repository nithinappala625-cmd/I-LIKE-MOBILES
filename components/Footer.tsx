import { Facebook, Instagram, Twitter, MapPin, Mail, Phone, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-gray-800 pt-24 pb-12 relative overflow-hidden">
      {/* Decorative gradient orb */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20 border-b border-gray-800 pb-20">
          
          {/* Brand Column */}
          <div className="lg:col-span-1 pr-4">
            <Link href="#" className="flex items-center gap-4 mb-8 group inline-flex">
               <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-gray-700 shadow-xl shrink-0 flex items-center justify-center bg-white group-hover:border-blue-500 transition-colors duration-500 relative">
                 <img 
                   src="/logo_new.jpeg" 
                   alt="I LIKE MOBILES Logo" 
                   className="w-full h-full object-cover scale-[1.35] origin-center group-hover:scale-[1.4] transition-transform duration-500" 
                 />
                 <div className="absolute inset-0 ring-inset ring-2 ring-black/10 rounded-full"></div>
               </div>
               <div className="flex flex-col">
                 <span className="text-2xl font-heading font-black text-white tracking-tight leading-none group-hover:text-blue-400 transition-colors">
                   I LIKE MOBILES
                 </span>
                 <span className="text-[10px] font-bold tracking-[0.3em] text-gray-500 uppercase mt-1">
                   Godavarikhani
                 </span>
               </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 font-medium">
              We deliver an elite purchasing experience combining exclusive prices with local, hands-on trust and guaranteed post-sales support.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-500 hover:bg-blue-600/10 transition-all duration-300 shadow-sm hover:-translate-y-1">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-pink-500 hover:bg-pink-600/10 transition-all duration-300 shadow-sm hover:-translate-y-1">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-400 hover:bg-blue-400/10 transition-all duration-300 shadow-sm hover:-translate-y-1">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-black uppercase tracking-widest text-xs mb-8 text-white">Explore</h4>
            <ul className="space-y-4">
              {['Home', 'Smartphones', 'New Arrivals', 'EMI Partners', 'Happy Customers'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-gray-400 font-medium hover:text-white text-sm transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-700 group-hover:bg-blue-500 transition-colors"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Store Info */}
          <div>
            <h4 className="font-heading font-black uppercase tracking-widest text-xs mb-8 text-white">Contact Us</h4>
            <ul className="space-y-6">
              <li className="flex gap-4 items-start group">
                <div className="w-10 h-10 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-center shrink-0 group-hover:border-gray-600 transition-colors">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-sm font-medium text-gray-400">
                  <span className="text-gray-200 font-bold block mb-1">Store Address</span>
                  Opp: Sahaja Children Hospital,<br/>Laxminagar, Ramagundam
                </div>
              </li>
              <li className="flex gap-4 items-start group">
                <div className="w-10 h-10 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-center shrink-0 group-hover:border-gray-600 transition-colors">
                  <Phone className="w-4 h-4 text-blue-400" />
                </div>
                <div className="text-sm font-medium text-gray-400">
                  <span className="text-gray-200 font-bold block mb-1">Direct Line</span>
                  9010211322
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="lg:col-span-1">
             <h4 className="font-heading font-black uppercase tracking-widest text-xs mb-8 text-white">Stay Updated</h4>
             <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl relative overflow-hidden group">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-emerald-400 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
               <Mail className="w-6 h-6 text-gray-400 mb-4" />
               <p className="text-sm text-gray-400 font-medium mb-4">Get the latest arrivals and exclusive deals straight to your inbox.</p>
               <div className="flex bg-[#0a0a0a] rounded-xl overflow-hidden border border-gray-800 focus-within:border-blue-500 transition-colors">
                 <input type="email" placeholder="Email Address" className="w-full bg-transparent text-sm text-white px-4 py-3 outline-none" />
                 <button className="bg-white text-black px-4 flex items-center justify-center hover:bg-gray-200 transition-colors">
                   <ArrowRight className="w-4 h-4 font-bold" />
                 </button>
               </div>
             </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-gray-500 font-semibold tracking-wide">
          <p>&copy; {new Date().getFullYear()} I LIKE MOBILES. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
          <p className="tracking-widest uppercase text-gray-300 font-black flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
            Designed with Professional Excellence
          </p>
        </div>
      </div>
    </footer>
  );
}
