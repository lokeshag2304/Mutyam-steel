"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

// ── Custom SVG Icons for Trust Strip ──
const TrustGenuineIcon = () => (
  <svg className="w-6 h-6 text-[#E53935] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.746 3.746 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
  </svg>
);

const TrustSolutionsIcon = () => (
  <svg className="w-6 h-6 text-[#E53935] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25m-9-5.25v9l9 5.25M3 7.5v9" />
  </svg>
);

const TrustSupportIcon = () => (
  <svg className="w-6 h-6 text-[#E53935] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A9.75 9.75 0 0 1 12 2.25h.008c5.385 0 9.75 4.365 9.75 9.75v.75m-19.5 0A2.25 2.25 0 0 0 4.5 15h1.5a2.25 2.25 0 0 0 2.25-2.25v-.75m-6 0h6m13.5 0a2.25 2.25 0 0 1 2.25 2.25H21a2.25 2.25 0 0 1-2.25-2.25v-.75m6 0h-6" />
  </svg>
);

const TrustGlobeIcon = () => (
  <svg className="w-6 h-6 text-[#E53935] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9s2.015-9 4.5-9m0 0a9.003 9.003 0 0 1 8.716 6.747M12 3a9.003 9.003 0 0 0-8.716 6.747M3.75 9h16.5M3.75 15h16.5" />
  </svg>
);

const TrustHandshakeIcon = () => (
  <svg className="w-6 h-6 text-[#E53935] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
  </svg>
);

export default function About() {
  const collageRef = useRef<HTMLDivElement>(null);
  const isCollageInView = useInView(collageRef, { once: true, margin: "-60px" });

  const leftRef = useRef<HTMLDivElement>(null);
  const isLeftInView = useInView(leftRef, { once: true, margin: "-60px" });

  const cards = [
    {
      image: "/gi-pipes.png",
      label: "Quality\nProducts",
      delay: 0.2,
      initial: { opacity: 0, x: -50, y: 50 },
      animate: { opacity: 1, x: 0, y: 28 },
    },
    {
      image: "/slide4.png",
      label: "Trusted\nPartnership",
      delay: 0.05,
      initial: { opacity: 0, y: -60 },
      animate: { opacity: 1, y: -22 },
    },
    {
      image: "/steel_engineer.png",
      label: "Committed\nService",
      delay: 0.3,
      initial: { opacity: 0, x: 50, y: 50 },
      animate: { opacity: 1, x: 0, y: 28 },
    },
  ];

  return (
    <section id="about" className="relative w-full bg-[#F4F4F2] overflow-hidden pt-0 lg:pt-2 pb-0 select-none">

      {/* Subtle background dot grid */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage: "radial-gradient(#d1d5db 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* MUTYAM watermark */}
      <div className="absolute left-0 bottom-[50px] z-0 select-none pointer-events-none opacity-[0.04] font-sans font-black text-[14vw] tracking-widest leading-none text-[#08111C] uppercase">
        MUTYAM
      </div>

      {/* Blueprint truss — bottom right */}
      <div className="absolute right-0 bottom-0 z-0 select-none pointer-events-none opacity-[0.04] w-[50%] h-[40%] text-[#08111C]">
        <svg className="w-full h-full" viewBox="0 0 500 300" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M 20,280 L 480,280 M 20,280 L 120,100 L 220,280 M 120,100 L 220,100 L 320,280 M 220,100 L 320,100 L 420,280 M 320,100 L 420,100 L 480,280" />
          <path d="M 120,100 L 120,280 M 220,100 L 220,280 M 320,100 L 320,280 M 420,100 L 420,280" strokeDasharray="3 3" />
        </svg>
      </div>

      {/* Red glow behind cards */}
      <div className="absolute top-1/2 right-[8%] -translate-y-1/2 w-[380px] h-[380px] rounded-full bg-[#E53935]/6 blur-[90px] pointer-events-none z-0" />

      {/* ── MAIN CONTENT ── */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pb-4 lg:pb-6">

          {/* LEFT COLUMN */}
          <motion.div
            ref={leftRef}
            initial={{ opacity: 0, x: -40 }}
            animate={isLeftInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col items-start ml-0 xl:-ml-[70px] mt-[60px] lg:mt-0"
          >
            {/* Section label */}
            <div className="flex items-center gap-2 mb-5">
              <span className="w-7 h-[2.5px] bg-[#E53935] rounded-full" />
              <span className="font-sans font-black text-[11.5px] tracking-[0.28em] text-[#E53935] uppercase">
                About Mutyam Steel
              </span>
            </div>

            {/* Headline */}
            <h2 className="font-sans font-black text-[26px] sm:text-[32px] md:text-[38px] tracking-tight uppercase leading-[1.05] text-[#08111C] mb-6">
              BUILT ON STRENGTH.<br />
              DRIVEN BY TRUST.<br />
              <span className="text-[#E53935]">DELIVERING EXCELLENCE.</span>
            </h2>

            {/* Description */}
            <p className="font-sans font-semibold text-[14px] sm:text-[14.5px] text-[#1F2937] leading-relaxed mb-3 max-w-[440px]">
              Mutyam Steel Pvt. Ltd. is an authorised distributor of Tata Steel products, serving customers across Telangana &amp; Andhra Pradesh with a wide range of structural steel and pipe solutions.
            </p>
            <p className="font-sans font-semibold text-[14px] sm:text-[14.5px] text-[#4B5563] leading-relaxed mb-9 max-w-[440px]">
              With decades of experience, a strong dealer network, and an unwavering commitment to quality, we help build a stronger and better tomorrow.
            </p>

            {/* CTA — outlined button */}
            <Link
              href="/about"
              className="group inline-flex items-center gap-2.5 h-[46px] px-7 border border-[#E53935] text-[#E53935] hover:bg-[#E53935] hover:text-white text-[11px] font-bold tracking-[0.12em] uppercase transition-all duration-300 rounded-[8px] cursor-pointer"
            >
              <span>Know More About Us</span>
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </motion.div>

          {/* RIGHT COLUMN — 3-card staggered collage */}
          <div
            ref={collageRef}
            className="lg:col-span-7 relative w-full h-[320px] min-[360px]:h-[400px] sm:h-[460px] md:h-[500px] lg:h-[540px] flex items-center justify-center overflow-visible mr-0 xl:-mr-[90px]"
          >
            {cards.map((card, index) => (
              <motion.div
                key={index}
                initial={card.initial}
                animate={isCollageInView ? card.animate : {}}
                transition={{ duration: 0.85, delay: card.delay, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.04, zIndex: 30, transition: { duration: 0.25 } }}
                className={`absolute cursor-pointer overflow-hidden shadow-2xl border border-black/8 bg-white
                  ${index === 1
                    ? "w-[40%] rounded-[24px] sm:rounded-[30px] z-10"
                    : "w-[33%] rounded-[20px] sm:rounded-[24px] z-0"
                  }
                  ${index === 0 ? "left-[0%]" : ""}
                  ${index === 1 ? "left-[30%]" : ""}
                  ${index === 2 ? "right-[0%]" : ""}
                `
                }
                style={{
                  aspectRatio: index === 1 ? "3/4.4" : "3/4.1",
                }}
              >
                {/* Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                  style={{ backgroundImage: `url('${card.image}')` }}
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

                {/* Label */}
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-5">
                  <span
                    className={`font-sans font-black text-white uppercase leading-[1.15] block whitespace-pre-line
                      ${index === 1 ? "text-[17px] sm:text-[20px]" : "text-[13px] sm:text-[15px]"}
                    `}
                  >
                    {card.label}
                  </span>
                  <div className={`bg-[#E53935] mt-2.5 rounded-full ${index === 1 ? "w-8 h-[3px]" : "w-6 h-[2px]"}`} />
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>

      {/* ── BOTTOM TRUST STRIP ── */}
      <div className="w-full bg-[#08111C] border-t border-white/5 py-5 md:py-6 text-white relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 md:gap-4 items-stretch divide-y sm:divide-y-0 sm:divide-x divide-white/5">

          <div className="flex items-center gap-3.5 pb-5 sm:pb-0 sm:px-3 md:px-4 cursor-default group transition-all duration-300">
            <div className="p-2 rounded-[8px] bg-white/5 border border-white/10 group-hover:bg-[#E53935]/15 group-hover:border-[#E53935]/25 transition-all duration-300 flex-shrink-0">
              <TrustGenuineIcon />
            </div>
            <span className="font-sans font-bold text-[11px] sm:text-[12px] tracking-wide leading-tight text-white/95 group-hover:text-[#E53935] transition-colors duration-300">
              100% Genuine Tata Steel Products
            </span>
          </div>

          <div className="flex items-center gap-3.5 pt-5 pb-5 sm:py-0 sm:px-3 md:px-6 cursor-default group transition-all duration-300">
            <div className="p-2 rounded-[8px] bg-white/5 border border-white/10 group-hover:bg-[#E53935]/15 group-hover:border-[#E53935]/25 transition-all duration-300 flex-shrink-0">
              <TrustSolutionsIcon />
            </div>
            <span className="font-sans font-bold text-[11px] sm:text-[12px] tracking-wide leading-tight text-white/95 group-hover:text-[#E53935] transition-colors duration-300">
              Wide Range of Solutions
            </span>
          </div>

          <div className="flex items-center gap-3.5 pt-5 pb-5 sm:py-0 sm:px-3 md:px-6 cursor-default group transition-all duration-300">
            <div className="p-2 rounded-[8px] bg-white/5 border border-white/10 group-hover:bg-[#E53935]/15 group-hover:border-[#E53935]/25 transition-all duration-300 flex-shrink-0">
              <TrustSupportIcon />
            </div>
            <span className="font-sans font-bold text-[11px] sm:text-[12px] tracking-wide leading-tight text-white/95 group-hover:text-[#E53935] transition-colors duration-300">
              Dedicated Support Team
            </span>
          </div>

          <div className="flex items-center gap-3.5 pt-5 pb-5 sm:py-0 sm:px-3 md:px-6 cursor-default group transition-all duration-300">
            <div className="p-2 rounded-[8px] bg-white/5 border border-white/10 group-hover:bg-[#E53935]/15 group-hover:border-[#E53935]/25 transition-all duration-300 flex-shrink-0">
              <TrustGlobeIcon />
            </div>
            <span className="font-sans font-bold text-[11px] sm:text-[12px] tracking-wide leading-tight text-white/95 group-hover:text-[#E53935] transition-colors duration-300">
              Pan India Supply Capability
            </span>
          </div>

          <div className="flex items-center gap-3.5 pt-5 sm:pt-0 sm:px-3 md:pl-6 cursor-default group transition-all duration-300">
            <div className="p-2 rounded-[8px] bg-white/5 border border-white/10 group-hover:bg-[#E53935]/15 group-hover:border-[#E53935]/25 transition-all duration-300 flex-shrink-0">
              <TrustHandshakeIcon />
            </div>
            <span className="font-sans font-bold text-[11px] sm:text-[12px] tracking-wide leading-tight text-white/95 group-hover:text-[#E53935] transition-colors duration-300">
              Customer First Approach
            </span>
          </div>

        </div>
      </div>

    </section>
  );
}
