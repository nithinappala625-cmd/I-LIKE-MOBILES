import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600", "800"], variable: "--font-heading" });

export const metadata: Metadata = {
  title: "I LIKE MOBILES | Premium Smartphones & Electronics",
  description: "Ramagundam's most trusted destination for brand new smartphones, smart TVs, and premium tech.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${outfit.variable} antialiased bg-[#f9f9fb] text-gray-900 min-h-screen relative font-sans overflow-x-hidden selection:bg-black selection:text-white`}>
        <Navbar />
        {children}
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
