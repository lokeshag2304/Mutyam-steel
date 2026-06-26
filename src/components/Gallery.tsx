"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const galleryItems = [
  {
    image: "/image_2021_07_23T11_40_44_263Z.png",
    title: "Dealer Conference",
    desc: "Annual meet celebrating our retail partners across Telangana & AP."
  },
  {
    image: "/image_2021_07_23T11_41_02_924Z.png",
    title: "Factory Operations",
    desc: "Seamless loading and quality checks of premium Tata Steel products."
  },
  {
    image: "/image_2021_07_23T11_43_40_286Z.png",
    title: "Award Handover",
    desc: "Honored for distribution excellence by Tata Steel leadership."
  },
  {
    image: "/mutyam_warehouse_trucks.png",
    title: "Stockyard Logistics",
    desc: "Vast inventory and transport logistics managed at our state-of-the-art warehouses."
  },
  {
    image: "/img4.png",
    title: "Team Collaboration",
    desc: "Dedicated support and engineering team driving customer success."
  }
];

export default function Gallery() {
  const [isLightMode, setIsLightMode] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  // Sync theme with DOM class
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

  // Update visible items count based on window size
  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth >= 1024) {
        setVisibleCount(3);
      } else if (window.innerWidth >= 640) {
        setVisibleCount(2);
      } else {
        setVisibleCount(1);
      }
    };
    updateCount();
    window.addEventListener("resize", updateCount);
    return () => window.removeEventListener("resize", updateCount);
  }, []);

  const maxIndex = Math.max(0, galleryItems.length - visibleCount);

  // Keep index within bounds when visible count changes
  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [visibleCount, maxIndex, currentIndex]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  // Automatic slide interval with pause-on-hover
  useEffect(() => {
    if (maxIndex <= 0 || isPaused) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 3500);

    return () => clearInterval(interval);
  }, [currentIndex, maxIndex, isPaused]);

  return (
    <section 
      id="gallery" 
      className="relative w-full pt-16 pb-6 lg:pt-20 lg:pb-8 select-none overflow-hidden bg-white"
    >
      {/* Subtle background dot grid overlay */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.25]"
        style={{ 
          backgroundImage: "radial-gradient(#d1d5db 1.5px, transparent 1.5px)", 
          backgroundSize: "28px 28px" 
        }}
      />

      {/* Background glow visual accent */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[350px] h-[350px] rounded-full blur-[100px] pointer-events-none z-0 bg-[#E53935]/4" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Info Column */}
          <div className="lg:col-span-4 flex flex-col items-start text-left pr-4">
            <span className="font-sans font-black text-[12px] tracking-[0.28em] text-[#E53935] uppercase mb-3.5">
              HAPPY MOMENTS
            </span>
            <h2 className="font-sans font-black text-[30px] sm:text-[36px] tracking-tight uppercase leading-[1.1] mb-6 text-[#08111C]">
              Moments That<br />Define Our Journey
            </h2>
            <a
              href="#gallery"
              className="group inline-flex items-center gap-2.5 h-[42px] px-6 border border-[#E53935] text-[#E53935] hover:bg-[#E53935] hover:text-white text-[11px] font-bold tracking-[0.12em] uppercase transition-all duration-300 rounded-[8px] cursor-pointer"
            >
              <span>View All Gallery</span>
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>

          {/* Right Carousel Column */}
          <div 
            className="lg:col-span-8 relative flex flex-col"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="relative flex items-center w-full">
              {/* Left Control Arrow */}
              {maxIndex > 0 && (
                <button
                  onClick={prevSlide}
                  className="absolute left-[-16px] lg:left-[-24px] z-20 w-9 h-9 rounded-full flex items-center justify-center shadow-md border transition-all duration-300 cursor-pointer outline-none border-black/[0.06] bg-white text-[#08111C] hover:border-[#E53935] hover:text-[#E53935] hover:scale-105"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
              )}

              {/* Carousel Viewport */}
              <div className="w-full overflow-hidden rounded-2xl py-1">
                <motion.div
                  className="flex"
                  animate={{ x: `-${currentIndex * (100 / visibleCount)}%` }}
                  transition={{ type: "spring", stiffness: 220, damping: 26 }}
                >
                  {galleryItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex-shrink-0 px-2"
                      style={{ width: `${100 / visibleCount}%` }}
                    >
                      <div className="relative aspect-square rounded-2xl overflow-hidden border transition-all duration-300 group shadow-sm cursor-pointer border-black/[0.06] hover:border-black/[0.12] bg-slate-50">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-w-[768px]) 100vw, 33vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 select-none pointer-events-none"
                        />
                        {/* Hover Overlay with Description sliding up from bottom */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#050B14]/95 via-[#050B14]/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 flex flex-col justify-end p-5 text-left">
                          <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <span className="inline-block px-2 py-0.5 rounded bg-[#E53935] text-white font-sans font-extrabold text-[8px] tracking-widest uppercase mb-2">
                              Moment
                            </span>
                            <h4 className="font-sans font-black text-[13px] text-white uppercase tracking-wider leading-tight">
                              {item.title}
                            </h4>
                            <p className="font-sans font-bold text-[11px] text-slate-300 mt-1 leading-normal">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Right Control Arrow */}
              {maxIndex > 0 && (
                <button
                  onClick={nextSlide}
                  className="absolute right-[-16px] lg:right-[-24px] z-20 w-9 h-9 rounded-full flex items-center justify-center shadow-md border transition-all duration-300 cursor-pointer outline-none border-black/[0.06] bg-white text-[#08111C] hover:border-[#E53935] hover:text-[#E53935] hover:scale-105"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              )}
            </div>

            {/* Pagination Dots Row */}
            {maxIndex > 0 && (
              <div className="flex justify-center items-center gap-2 mt-6 w-full">
                {Array.from({ length: maxIndex + 1 }).map((_, idx) => {
                  const isActive = currentIndex === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`transition-all duration-300 cursor-pointer outline-none ${
                        isActive 
                          ? "w-8 h-1.5 rounded-full bg-[#E53935]"
                          : "w-1.5 h-1.5 rounded-full bg-slate-300 hover:bg-slate-400"
                      }`}
                    />
                  );
                })}
              </div>
            )}
          </div>
          
        </div>
      </div>
    </section>
  );
}
