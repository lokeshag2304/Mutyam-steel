"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

// ── Icons for the 6 Cards (Light-weight clean line art) ──
const AwardIcon = () => (
  <svg className="w-8 h-8 text-[#E53935]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
    <circle cx="12" cy="9.5" r="5.5" />
    <path d="M8 14.5L5.5 21.5l6.5-3.5 6.5 3.5-2.5-7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 7l.8 1.6 1.8.2-1.3 1.3.3 1.8-1.6-.8-1.6.8.3-1.8-1.3-1.3 1.8-.2.8-1.6z" fill="currentColor" />
  </svg>
);

const ShieldCheckIcon = () => (
  <svg className="w-8 h-8 text-[#E53935]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
  </svg>
);

const StackedLayersIcon = () => (
  <svg className="w-8 h-8 text-[#E53935]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.429 9.75L2.25 12l4.179 2.25m11.142 0L21.75 12l-4.179-2.25m-11.142 0L12 7.5l4.179 2.25m-11.142 0l4.179 2.25L12 12m0 0l4.179-2.25" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.429 13.5L2.25 15.75l4.179 2.25m11.142 0l4.179-2.25L12 15.75m0 0l4.179 2.25" className="opacity-60" />
  </svg>
);

const DeliveryTruckIcon = () => (
  <svg className="w-8 h-8 text-[#E53935]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
    <circle cx="8" cy="8" r="5" strokeLinecap="round" strokeLinejoin="round" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 5.5V8l1.5 1.5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 9h3.586a1 1 0 01.707.293l2.414 2.414a1 1 0 01.293.707V15a1 1 0 01-1 1h-2" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.5h7" className="opacity-60" />
    <circle cx="10.5" cy="16.5" r="1.5" />
    <circle cx="16.5" cy="16.5" r="1.5" />
  </svg>
);

const CustomerStarIcon = () => (
  <svg className="w-8 h-8 text-[#E53935]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5v-1.5a6 6 0 016-6h3a6 6 0 016 6v1.5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 4.5l.6 1.2 1.3.2-.9.9.2 1.3-1.2-.6-1.2.6.2-1.3-.9-.9 1.3-.2.6-1.2z" fill="currentColor" />
  </svg>
);

const CalendarExperienceIcon = () => (
  <svg className="w-8 h-8 text-[#E53935]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
    <circle cx="8" cy="8" r="2.5" className="opacity-60" />
    <path d="M4.5 15.5a3.5 3.5 0 017 0" strokeLinecap="round" className="opacity-60" />
    <circle cx="16" cy="8" r="2.5" className="opacity-60" />
    <path d="M12.5 15.5a3.5 3.5 0 017 0" strokeLinecap="round" className="opacity-60" />
    <circle cx="12" cy="11.5" r="3" />
    <path d="M7.5 20.5a4.5 4.5 0 019 0" strokeLinecap="round" />
  </svg>
);

export default function WhyChooseUs() {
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

  const features = [
    {
      icon: <AwardIcon />,
      title: "Authorised Distributor\nof Tata Steel Products",
      desc: "Genuine products with assured quality.",
    },
    {
      icon: <ShieldCheckIcon />,
      title: "Premium Quality\nMaterials",
      desc: "Built to meet the highest industry standards.",
    },
    {
      icon: <StackedLayersIcon />,
      title: "Wide Range\nof Solutions",
      desc: "Pipes, structural steel & custom solutions.",
    },
    {
      icon: <DeliveryTruckIcon />,
      title: "Timely Delivery\nYou Can Count On",
      desc: "On-time delivery across Telangana & Andhra.",
    },
    {
      icon: <CustomerStarIcon />,
      title: "Customer First\nApproach",
      desc: "Your success is our commitment.",
    },
    {
      icon: <CalendarExperienceIcon />,
      title: "Decades of\nExperience",
      desc: "25+ years of trust and excellence.",
    },
  ];

  return (
    <section 
      id="why-choose-us" 
      className={`relative w-full overflow-hidden py-10 lg:py-14 select-none transition-colors duration-500
        ${isLightMode ? "bg-[#FAFAF8]" : "bg-[#07111D]"}`}
    >
      {/* Background radial dot grid pattern */}
      <div 
        className={`absolute inset-0 z-0 pointer-events-none transition-opacity duration-500
          ${isLightMode ? "opacity-[0.12]" : "opacity-[0.04]"}`}
        style={{
          backgroundImage: "radial-gradient(#d1d5db 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px"
        }}
      />

      {/* ── PREMIUM DETAILED ARCHITECTURAL STEEL STRUCTURE BACKGROUND ILLUSTRATION (z-0) ── */}
      <div 
        className="absolute -top-[80px] md:-top-[110px] lg:-top-[150px] right-0 w-[68%] md:w-[58%] lg:w-[50%] h-[135%] pointer-events-none z-0 select-none overflow-hidden"
        style={{
          maskImage: "linear-gradient(225deg, rgba(0,0,0,1) 10%, rgba(0,0,0,0.75) 50%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage: "linear-gradient(225deg, rgba(0,0,0,1) 10%, rgba(0,0,0,0.75) 50%, rgba(0,0,0,0) 100%)"
        }}
      >
        <Image 
          src="/steel_truss_sketch.png"
          alt="Structural Steel CAD Framework"
          fill
          sizes="(max-w-768px) 68vw, 50vw"
          className={`object-cover object-right-top transition-all duration-500
            ${isLightMode 
              ? "mix-blend-multiply opacity-[0.35]" 
              : "invert mix-blend-screen opacity-[0.16]"
            }`}
        />
      </div>

      {/* Content wrapper */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Left Aligned */}
        <div className="flex flex-col items-start mb-10">
          {/* Section label */}
          <div className="flex items-center gap-2 mb-3">
            <span className="w-8 h-[2px] bg-[#E53935]" />
            <span className="font-sans font-black text-[12.5px] sm:text-[13px] tracking-[0.28em] text-[#E53935] uppercase">
              WHY CHOOSE MUTYAM STEEL
            </span>
          </div>

          {/* Headline */}
          <h2 className={`font-sans font-black text-[28px] sm:text-[36px] md:text-[42px] lg:text-[46px] tracking-tight leading-[1.1] transition-colors duration-500
            ${isLightMode ? "text-[#08111C]" : "text-white"}`}
          >
            Strength<span className="text-[#E53935]">.</span> Quality<span className="text-[#E53935]">.</span> Reliability<span className="text-[#E53935]">.</span>
          </h2>
        </div>

        {/* Compact 6-column grid on desktop */}
        <div 
          ref={containerRef}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-6 gap-[20px] lg:gap-[24px] w-full"
        >
          {features.map((feat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className={`flex flex-col justify-between p-5 sm:p-6 rounded-[20px] border shadow-md backdrop-blur-md transition-all duration-500 group cursor-default
                ${isLightMode 
                  ? "bg-white/65 border-black/[0.05] hover:bg-white/85 hover:border-[#E53935]/40 hover:shadow-[0_12px_40px_-12px_rgba(229,57,53,0.08)]" 
                  : "bg-[#0C1726]/45 border-white/[0.05] hover:bg-[#0C1726]/65 hover:border-[#E53935]/30 hover:shadow-[0_12px_40px_-12px_rgba(229,57,53,0.18)]"
                }`}
            >
              <div>
                {/* Icon */}
                <div className="flex items-center mb-5">
                  {feat.icon}
                </div>

                {/* Content */}
                <h3 className={`font-sans font-black text-[15.5px] sm:text-[16.5px] md:text-[17.5px] tracking-tight leading-[1.25] mb-2 whitespace-pre-line transition-colors duration-500
                  ${isLightMode ? "text-[#08111C]" : "text-white"}`}
                >
                  {feat.title}
                </h3>
                <p className={`font-sans font-medium text-[13.5px] sm:text-[14px] leading-relaxed transition-colors duration-500
                  ${isLightMode ? "text-[#4B5563]" : "text-[#9CA3AF]"}`}
                >
                  {feat.desc}
                </p>
              </div>

              {/* Bottom short red accent bar */}
              <div className="mt-5">
                <div className="w-5 h-[2px] bg-[#E53935] transition-all duration-300 group-hover:w-8" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
