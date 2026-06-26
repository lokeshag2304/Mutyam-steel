"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

// ── Icons for the Blue Circular Badges ──
const PipeBadgeIcon = () => (
  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <circle cx="9" cy="9" r="6" />
    <circle cx="15" cy="15" r="6" />
    <line x1="9" y1="9" x2="15" y2="15" strokeDasharray="2 2" />
  </svg>
);

const HollowSectionIcon = () => (
  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <rect x="5" y="5" width="6" height="6" rx="1" />
    <rect x="13" y="5" width="6" height="6" rx="1" />
    <rect x="5" y="13" width="6" height="6" rx="1" />
    <rect x="13" y="13" width="6" height="6" rx="1" />
  </svg>
);

export default function Products() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const [isLightMode, setIsLightMode] = useState(false);

  // Sync state with DOM class on mount
  useEffect(() => {
    setIsLightMode(document.documentElement.classList.contains("light-mode"));

    const observer = new MutationObserver(() => {
      setIsLightMode(document.documentElement.classList.contains("light-mode"));
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"]
    });

    return () => observer.disconnect();
  }, []);

  const products = [
    {
      title: "TATA GI PIPES",
      subtitle: "Strong. Durable. Corrosion Resistant.",
      desc: "High-quality GI pipes for industrial, commercial and residential applications. Built to last with superior corrosion resistance and long service life.",
      image: "/gi-pipes.png",
      badge: <PipeBadgeIcon />,
      delay: 0.15,
    },
    {
      title: "TATA STRUCTURA STEEL",
      subtitle: "Hollow Sections for Stronger Structures.",
      desc: "Precision engineered hollow sections for industrial and structural applications. Excellent load-bearing capacity and architectural clean aesthetics.",
      image: "/structura-steel.png",
      badge: <HollowSectionIcon />,
      delay: 0.3,
    },
  ];

  return (
    <section 
      id="products" 
      className={`relative w-full overflow-hidden pt-[30px] lg:pt-[40px] pb-[60px] lg:pb-[70px] select-none transition-colors duration-500 ${isLightMode ? "bg-[#ebf4fc]" : "bg-[#07111D]"}`}
      style={{
        backgroundImage: isLightMode 
          ? "radial-gradient(circle at 50% 50%, #ffffff 0%, #ebf4fc 100%)" 
          : "radial-gradient(circle at 50% 50%, #0e1d2f 0%, #07111D 100%)"
      }}
    >
      {/* Soft industrial texture grid overlay */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.02] transition-all duration-500"
        style={{
          backgroundImage: isLightMode 
            ? "radial-gradient(#08111c 1px, transparent 1px)" 
            : "radial-gradient(#ffffff 1px, transparent 1px)",
          backgroundSize: "32px 32px"
        }}
      />

      {/* Subtle blue accent light source behind grid */}
      <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[120px] pointer-events-none z-0 transition-colors duration-500 ${isLightMode ? "bg-[#005A9C]/3" : "bg-[#005A9C]/5"}`} />

      {/* Giant faint watermark text */}
      <div className={`absolute right-6 top-[15px] z-0 select-none pointer-events-none font-sans font-black text-[12vw] tracking-widest leading-none uppercase transition-colors duration-500
        ${isLightMode ? "text-[#005A9C]/[0.02]" : "text-white/[0.01]"}`}
      >
        TATA
      </div>

      {/* Isometric blueprint schematic line-art SVG */}
      <div className={`absolute left-0 bottom-0 z-0 select-none pointer-events-none w-[320px] h-[220px] transition-colors duration-500
        ${isLightMode ? "text-[#005A9C]/8 opacity-[0.45]" : "text-white/5 opacity-50"}`}
      >
        <svg className="w-full h-full" viewBox="0 0 320 220" fill="none" stroke="currentColor" strokeWidth="1.2">
          {/* Concentric pipe profiles */}
          <circle cx="80" cy="140" r="45" />
          <circle cx="80" cy="140" r="35" strokeDasharray="3 3" />
          <circle cx="80" cy="140" r="25" />
          {/* Hollow section beam profiles */}
          <rect x="180" y="60" width="70" height="70" rx="3" />
          <rect x="185" y="65" width="60" height="60" rx="2" strokeDasharray="3 3" />
          {/* Isometric grid support lines */}
          <line x1="10" y1="200" x2="310" y2="200" />
          <line x1="80" y1="95" x2="180" y2="95" strokeDasharray="2 4" />
          <line x1="80" y1="140" x2="180" y2="140" strokeDasharray="2 4" />
        </svg>
      </div>

      {/* Main Container constrained to 1440px */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* TOP HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="flex flex-col items-start">
            <span className="font-sans font-black text-xs tracking-[0.28em] text-[#E53935] uppercase mb-3">
              OUR PRODUCTS
            </span>
            <h2 className={`font-sans font-black text-[24px] sm:text-[32px] md:text-[38px] lg:text-[42px] tracking-tight uppercase leading-[1.1] transition-colors duration-500 ${isLightMode ? "text-[#08111C]" : "text-white"}`}>
              Built on Quality. Backed by Tata.
            </h2>
          </div>

          <Link 
            href="/products" 
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-[8px] border border-[#E53935] text-[#E53935] font-sans font-bold text-xs tracking-wider uppercase transition-all duration-300 hover:bg-[#E53935] hover:text-white hover:shadow-lg hover:shadow-[#E53935]/20 cursor-pointer"
          >
            <span>View All Products</span>
            <svg 
              className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>

        {/* MAIN PRODUCT LAYOUT (2 Cards) */}
        <div 
          ref={containerRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-[30px] w-full"
        >
          {products.map((prod, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: prod.delay, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ 
                y: -5, 
                borderColor: isLightMode ? "rgba(0, 0, 0, 0.12)" : "rgba(255, 255, 255, 0.18)",
                boxShadow: isLightMode 
                  ? "0 15px 35px -10px rgba(31, 38, 135, 0.08)" 
                  : "0 15px 35px -10px rgba(0, 0, 0, 0.6)"
              }}
              className={`group relative w-full md:h-[300px] rounded-[22px] border transition-all duration-300 cursor-pointer flex flex-col md:flex-row shadow-2xl
                ${isLightMode 
                  ? "bg-white border-black/[0.06]" 
                  : "bg-[#0C1726] border-white/[0.08]"
                }`}
            >
              {/* Left Side: Large ultra-HD industrial image */}
              <div className="relative w-full md:w-[42%] h-[200px] md:h-full overflow-hidden flex-shrink-0 bg-black/40">
                <Image
                  src={prod.image}
                  alt={prod.title}
                  fill
                  sizes="(max-w-768px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                  priority={index === 0}
                />

                {/* Bottom-left small circular blue icon badge */}
                <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 w-10 h-10 rounded-full bg-[#005A9C]/90 backdrop-blur-sm shadow-lg flex items-center justify-center border border-white/10 z-20">
                  {prod.badge}
                </div>
              </div>

              {/* Right Side: Product Details */}
              <div className="flex flex-col justify-between p-5 sm:p-6 flex-grow">
                <div>
                  <h3 className={`font-sans font-black text-[20px] sm:text-[22px] md:text-[24px] tracking-tight uppercase mb-1 transition-colors duration-500
                    ${isLightMode ? "text-[#08111C]" : "text-white"}`}
                  >
                    {prod.title}
                  </h3>
                  <div className={`font-sans font-bold text-[11.5px] sm:text-[12.5px] md:text-[13px] tracking-wider mb-3 uppercase transition-colors duration-500
                    ${isLightMode ? "text-[#08111C]/70" : "text-white/60"}`}
                  >
                    {prod.subtitle}
                  </div>
                  <p className={`font-sans font-medium text-[13.5px] sm:text-[14.5px] md:text-[15.5px] leading-relaxed max-w-[280px] md:max-w-none transition-colors duration-500
                    ${isLightMode ? "text-[#2C3E50]" : "text-[#E2E8F0]"}`}
                  >
                    {prod.desc}
                  </p>
                </div>

                {/* Bottom Explore Button */}
                <div className="inline-flex items-center gap-1.5 self-start px-4 py-2 rounded-[8px] bg-[#E53935] text-white font-sans font-bold text-[11px] tracking-wider uppercase shadow-md transition-all duration-300 hover:bg-[#d32f2f] hover:shadow-lg hover:shadow-[#E53935]/15 mt-4 md:mt-0">
                  <span>Explore Product</span>
                  <svg 
                    className="w-4.5 h-4.5 transform group-hover:translate-x-1.5 transition-transform duration-300" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor" 
                    strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
