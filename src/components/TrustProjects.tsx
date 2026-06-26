"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

// ── CUSTOM VECTOR LOGOS ──
const JswCementLogo = () => (
  <div className="flex items-center gap-1">
    <svg className="w-20 h-6 sm:w-24 sm:h-8" viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 14 C18 10, 32 10, 36 12 C30 13, 20 16, 16 20 Z" fill="#E53935" />
      <path d="M22 10 C28 6, 42 6, 46 8 C40 9, 30 12, 26 16 Z" fill="#E53935" opacity="0.8" />
      <text x="10" y="32" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="20" fill="#0056A4" fontStyle="italic">JSW</text>
      <text x="56" y="32" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="13" fill="#0056A4">Cement</text>
    </svg>
  </div>
);

const MeilLogo = () => (
  <div className="flex items-center gap-1.5 text-left">
    <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="2" fill="#E53935" />
      <path d="M4 6 H8 L12 12 L16 6 H20 V18 H16 V10 L12 15 L8 10 V18 H4 Z" fill="white" />
    </svg>
    <div className="flex flex-col leading-none">
      <span className="font-sans font-black text-[15px] text-[#002B7F] tracking-tight">meil</span>
      <span className="font-sans font-medium text-[5px] text-slate-500 tracking-tight mt-0.5 whitespace-nowrap">Megha Engineering & Infrastructures Ltd</span>
    </div>
  </div>
);

const LaxmiInfobahnLogo = () => (
  <div className="flex flex-col items-center leading-none text-center">
    <svg className="w-12 h-6" viewBox="0 0 60 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M30 5 L10 25 H30 Z" fill="#000000" />
      <path d="M30 5 L50 25 H30 Z" fill="#D4AF37" />
      <line x1="30" y1="5" x2="30" y2="25" stroke="#FFFFFF" strokeWidth="1" />
    </svg>
    <div className="flex items-center gap-1 mt-1">
      <span className="font-sans font-black text-[9px] text-[#000000] tracking-wider uppercase">LAXMI</span>
      <span className="font-sans font-bold text-[9px] text-[#D4AF37] tracking-wider uppercase">INFOBAHN</span>
    </div>
  </div>
);

const LtLogo = () => (
  <div className="flex items-center gap-1">
    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#071827] flex items-center justify-center font-sans font-black text-[8px] sm:text-[9px] text-[#D4AF37] border border-[#D4AF37] flex-shrink-0">
      L&T
    </div>
    <div className="flex flex-col items-start leading-none text-left">
      <span className="font-sans font-black text-[8px] sm:text-[9px] text-[#071827] tracking-wider uppercase">LARSEN & TOUBRO</span>
      <span className="font-sans font-semibold text-[4.5px] sm:text-[5px] text-slate-500 tracking-widest uppercase mt-0.5">Engineering Trust</span>
    </div>
  </div>
);

const TataSteelLogo = () => (
  <div className="flex flex-col items-center leading-none">
    <span className="font-sans font-black text-[15px] sm:text-[16px] text-[#005A9C] tracking-widest uppercase">TATA</span>
    <span className="font-sans font-bold text-[7px] text-slate-500 tracking-wider uppercase mt-0.5">TATA STEEL</span>
  </div>
);

const SugnaLogo = () => (
  <div className="flex flex-col items-center leading-none text-center relative py-1">
    <svg className="absolute top-0 w-16 h-3" viewBox="0 0 60 10" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 8 C15 2, 45 2, 55 8" stroke="#0056A4" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
    <span className="font-sans font-black text-[15px] text-[#E53935] tracking-wide mt-1.5">SUGNA</span>
    <div className="bg-[#0056A4] text-white font-sans font-black text-[5.5px] tracking-widest uppercase px-1.5 py-0.5 rounded-sm mt-0.5">
      PREMIUM STEEL
    </div>
    <span className="font-serif italic text-[5.5px] text-[#0056A4] tracking-tight mt-0.5">
      Symbol of Strength
    </span>
  </div>
);

const SriSreenivasaLogo = () => (
  <div className="flex items-center gap-1.5 text-left">
    <svg className="w-6 h-6 sm:w-7 sm:h-7 flex-shrink-0" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="14" stroke="#0056A4" strokeWidth="2.5" fill="none" />
      <path d="M10 20 C10 12, 22 12, 22 20" stroke="#D4AF37" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="16" cy="16" r="3" fill="#0056A4" />
    </svg>
    <div className="flex flex-col leading-none">
      <span className="font-sans font-black text-[9px] sm:text-[10px] text-[#0056A4] uppercase tracking-tight">Sri Sreenivasa</span>
      <span className="font-sans font-black text-[7.5px] sm:text-[8px] text-[#E53935] uppercase tracking-wider mt-0.5">CONSTRUCTIONS</span>
      <span className="font-sans font-medium text-[4.5px] text-slate-500 mt-0.5">An ISO 9001:2015 company</span>
    </div>
  </div>
);

const PhoenixGroupLogo = () => (
  <div className="flex items-center gap-1.5 text-left">
    <svg className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 18 C4 10, 20 10, 20 18" stroke="#800020" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M8 18 C8 14, 16 14, 16 18" stroke="#E53935" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
    <span className="font-sans font-black text-[10px] sm:text-[11px] text-[#1E293B] tracking-wider uppercase">PHOENIX GROUP</span>
  </div>
);

const NccLogo = () => (
  <div className="flex items-center gap-1 text-left">
    <div className="w-5 h-5 bg-[#005A9C] rounded flex items-center justify-center text-white font-sans font-black text-[8px] flex-shrink-0">
      NCC
    </div>
    <span className="font-sans font-bold text-[9px] sm:text-[10px] text-[#071827] tracking-wider uppercase">NCC LTD</span>
  </div>
);

const AparnaLogo = () => (
  <div className="flex flex-col items-center leading-none">
    <span className="font-sans font-black text-[14px] sm:text-[15px] text-[#0F172A] tracking-[0.18em] uppercase">APARNA</span>
    <span className="font-sans font-bold text-[5px] text-slate-400 tracking-widest uppercase mt-0.5">LEAD WITH VALUE</span>
  </div>
);

export default function TrustProjects() {
  const [logoIndex, setLogoIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(5);
  const [isPaused, setIsPaused] = useState(false);

  const clientLogos = [
    { name: "JSW Cement", logo: <JswCementLogo /> },
    { name: "MEIL", logo: <MeilLogo /> },
    { name: "Laxmi Infobahn", logo: <LaxmiInfobahnLogo /> },
    { name: "Tata Steel", logo: <TataSteelLogo /> },
    { name: "Sugna", logo: <SugnaLogo /> },
    { name: "Sri Sreenivasa Constructions", logo: <SriSreenivasaLogo /> },
    { name: "Phoenix Group", logo: <PhoenixGroupLogo /> },
    { name: "NCC", logo: <NccLogo /> },
    { name: "Aparna", logo: <AparnaLogo /> },
    { name: "L&T", logo: <LtLogo /> }
  ];

  const projects = [
    {
      image: "/metro_rail.png",
      category: "Infrastructure",
      date: "22 Oct 2025",
      name: "METRO RAIL PROJECT",
      desc: "Providing structural strength and high load-bearing capacity for elevated railway routes."
    },
    {
      image: "/hyderabad_airport.png",
      category: "Aviation",
      date: "15 Nov 2025",
      name: "HYDERABAD AIRPORT",
      desc: "Premium grade Tata Steel products used for long-span roof terminals and new extensions."
    },
    {
      image: "/highway_flyover.png",
      category: "Highways",
      date: "05 Dec 2025",
      name: "NATIONAL FLYOVER",
      desc: "Reinforced steel solutions designed to withstand high heavy-traffic loading conditions."
    }
  ];

  // Adjust visible count responsive
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setVisibleCount(5);
      } else if (window.innerWidth >= 768) {
        setVisibleCount(3);
      } else {
        setVisibleCount(2);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxLogoIndex = Math.max(0, clientLogos.length - visibleCount);

  const nextLogo = () => {
    setLogoIndex((prev) => (prev >= maxLogoIndex ? 0 : prev + 1));
  };

  const prevLogo = () => {
    setLogoIndex((prev) => (prev <= 0 ? maxLogoIndex : prev - 1));
  };

  // Auto scroll logic for logo carousel
  useEffect(() => {
    if (isPaused || maxLogoIndex <= 0) return;
    const interval = setInterval(() => {
      nextLogo();
    }, 3000);
    return () => clearInterval(interval);
  }, [logoIndex, isPaused, maxLogoIndex]);

  return (
    <section 
      id="clients-projects" 
      className="relative w-full py-16 lg:py-20 select-none overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white"
    >
      {/* Blueprint framework background illustration */}
      <div 
        className="absolute right-0 top-6 w-[55%] h-[90%] opacity-[0.08] bg-no-repeat bg-contain bg-right pointer-events-none select-none z-0"
        style={{ backgroundImage: "url('/steel_framework_cad.png')" }}
      />

      {/* Subtle dotted background grid */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.25]"
        style={{ 
          backgroundImage: "radial-gradient(#d1d5db 1.5px, transparent 1.5px)", 
          backgroundSize: "28px 28px" 
        }}
      />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* SECTION TITLE */}
        <div className="text-center mb-10 max-w-3xl mx-auto">
          <span className="font-sans font-black text-[13px] sm:text-[15px] tracking-[0.32em] text-[#E53935] uppercase mb-3.5 block">
            Our Trusted Clients &amp; Projects
          </span>
          <p className="font-sans font-semibold text-[13.5px] sm:text-[14.5px] text-slate-500 leading-relaxed">
            We proudly collaborate with India&apos;s leading infrastructure companies and contribute to some of the country&apos;s most significant commercial, industrial, and public infrastructure developments.
          </p>
        </div>

        {/* TWO STACKED BLOCKS CONTAINER */}
        <div className="flex flex-col gap-6">
          
          {/* TOP BLOCK: Trusted Clients */}
          <div 
            className="bg-white rounded-[22px] border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] p-6 lg:p-7 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-6 relative z-10"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Left Block Text */}
            <div className="w-full lg:w-[25%] flex flex-col items-start text-left flex-shrink-0">
              <span className="font-sans font-extrabold text-[10px] tracking-widest text-[#E53935] uppercase mb-1.5">
                OUR PARTNERS
              </span>
              <h3 className="font-sans font-black text-[18px] sm:text-[20px] text-[#071827] leading-tight">
                Corporate Clients
              </h3>
              <p className="font-sans font-medium text-[11.5px] text-slate-400 mt-1">
                Collaborating with industry pioneers.
              </p>
            </div>

            {/* Right Block Carousel */}
            <div className="w-full lg:w-[75%] relative flex items-center">
              {/* Prev Button */}
              <button 
                onClick={prevLogo} 
                className="absolute left-[-12px] z-20 w-8 h-8 rounded-full border border-slate-100 bg-white shadow-sm flex items-center justify-center text-slate-600 hover:text-[#E53935] transition-all hover:scale-105 cursor-pointer outline-none"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Viewport */}
              <div className="w-full overflow-hidden px-5 py-1">
                <motion.div 
                  className="flex"
                  animate={{ x: `-${logoIndex * (100 / visibleCount)}%` }}
                  transition={{ type: "spring", stiffness: 180, damping: 22 }}
                >
                  {clientLogos.map((item, idx) => (
                    <div 
                      key={idx} 
                      className="flex-shrink-0 px-2 flex justify-center items-center"
                      style={{ width: `${100 / visibleCount}%` }}
                    >
                      <div className="w-full h-[64px] bg-slate-50/50 hover:bg-white rounded-xl border border-slate-100 hover:border-slate-200/80 flex items-center justify-center p-3.5 transition-all duration-300 hover:shadow-[0_8px_20px_rgba(0,0,0,0.04)] hover:-translate-y-1">
                        {item.logo}
                      </div>
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Next Button */}
              <button 
                onClick={nextLogo} 
                className="absolute right-[-12px] z-20 w-8 h-8 rounded-full border border-slate-100 bg-white shadow-sm flex items-center justify-center text-slate-600 hover:text-[#E53935] transition-all hover:scale-105 cursor-pointer outline-none"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Simple Progress Bar Overlay at Bottom */}
            {maxLogoIndex > 0 && (
              <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-slate-100">
                <div 
                  className="h-full bg-[#E53935] transition-all duration-500"
                  style={{ width: `${((logoIndex + visibleCount) / clientLogos.length) * 100}%` }}
                />
              </div>
            )}
          </div>

          {/* BOTTOM BLOCK: Prestigious Projects */}
          <div className="bg-white rounded-[22px] border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] p-6 lg:p-7 flex flex-col lg:flex-row gap-8 items-stretch justify-between relative z-10">
            
            {/* Left Block Text (30%) */}
            <div className="lg:w-[30%] w-full flex flex-col items-start text-left justify-between py-1">
              <div>
                <span className="font-sans font-extrabold text-[10px] tracking-widest text-[#E53935] uppercase mb-2 block">
                  — PRESTIGIOUS PORTFOLIO
                </span>
                <h3 className="font-sans font-black text-[24px] sm:text-[28px] text-[#071827] leading-tight uppercase mb-4">
                  Projects That<br />Define Quality.
                </h3>
                <p className="font-sans font-semibold text-[13px] text-slate-500 leading-relaxed mb-6">
                  We contribute to India&apos;s key infrastructure developments, delivering unparalleled strength and structural durability through premium-grade steel distribution.
                </p>
              </div>
              
              <a 
                href="#contact" 
                className="inline-flex items-center gap-2 h-[42px] px-6 border border-[#E53935]/80 hover:border-[#E53935] text-[#E53935] hover:bg-[#E53935] hover:text-white text-[11px] font-bold tracking-wider uppercase transition-all duration-300 rounded-[8px] cursor-pointer"
              >
                <span>View All Projects</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>

            {/* Right Block Cards (70%) */}
            <div className="lg:w-[70%] w-full">
              <div className="flex lg:grid lg:grid-cols-3 gap-5 overflow-x-auto lg:overflow-x-visible snap-x snap-mandatory pb-2 lg:pb-0 scroll-smooth custom-scrollbar">
                {projects.map((project, idx) => (
                  <div 
                    key={idx}
                    className="flex-shrink-0 w-[85%] sm:w-[48%] lg:w-auto snap-start bg-white rounded-xl border border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group/card hover:-translate-y-1 overflow-hidden"
                  >
                    {/* Card Image */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image 
                        src={project.image}
                        alt={project.name}
                        fill
                        sizes="(max-w-768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-105 select-none pointer-events-none"
                      />
                      <div className="absolute top-3 left-3 bg-[#E53935] text-white font-sans font-extrabold text-[8px] tracking-widest uppercase px-2.5 py-1 rounded">
                        {project.category}
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-4 flex flex-col items-start text-left flex-grow relative">
                      <span className="font-sans font-bold text-[9px] text-slate-400 tracking-wider uppercase">
                        {project.date}
                      </span>
                      
                      <h4 className="font-sans font-black text-[13px] text-[#071827] mt-1 uppercase tracking-wide group-hover/card:text-[#E53935] transition-colors duration-200 relative inline-block">
                        {project.name}
                        <span className="absolute bottom-[-1.5px] left-0 w-0 h-[1.5px] bg-[#E53935] group-hover/card:w-full transition-all duration-300" />
                      </h4>

                      <p className="font-sans font-medium text-[11px] text-slate-500 mt-2 leading-relaxed flex-grow">
                        {project.desc}
                      </p>

                      <a 
                        href="#contact" 
                        className="inline-flex items-center gap-1 text-[#E53935] hover:text-[#d32f2f] font-sans font-black text-[10px] tracking-wider uppercase mt-4 group/link"
                      >
                        <span>Read More</span>
                        <svg className="w-3.5 h-3.5 transform group-hover/link:translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
