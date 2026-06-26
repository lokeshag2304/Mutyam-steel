"use client";

import Link from "next/link";

export default function CTA() {
  return (
    <section className="relative py-16 bg-brand-navy overflow-visible z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Floating Card */}
        <div className="relative rounded-[32px] border border-white/[0.08] bg-[#0b1c2e]/60 backdrop-blur-xl p-8 md:p-12 lg:p-16 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden group">
          
          {/* Fading diagonal grid background to simulate structural frames */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(135deg, white 1px, transparent 1px),
                linear-gradient(45deg, white 1px, transparent 1px)
              `,
              backgroundSize: "24px 24px"
            }}
          />
          
          {/* Right side red visual overlay fade */}
          <div className="absolute top-0 right-0 w-[40%] h-full bg-gradient-to-l from-brand-red/5 to-transparent pointer-events-none" />

          {/* Card Content Grid */}
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            
            {/* Left: Icon, Text & Divider */}
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 lg:gap-8 flex-grow max-w-4xl">
              {/* Engineering Outline Icon */}
              <div className="flex-shrink-0 w-14 h-14 rounded-2xl border border-brand-red/20 bg-brand-red/5 flex items-center justify-center text-brand-red shadow-[0_4px_15px_rgba(229,57,53,0.15)]">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>

              {/* Heading */}
              <div className="flex-shrink-0">
                <h3 className="font-display font-black text-2xl md:text-3xl lg:text-[32px] tracking-tight uppercase leading-[1.1] text-white">
                  READY TO BUILD <br /> <span className="text-brand-red">SOMETHING STRONG?</span>
                </h3>
              </div>

              {/* Vertical line divider (large screens) */}
              <div className="hidden lg:block w-[1px] h-14 bg-white/10 self-center" />

              {/* Description */}
              <p className="font-sans text-sm text-slate-300 leading-relaxed max-w-[320px]">
                Partner with Mutyam Steel for premium steel solutions engineered for strength, reliability, and long-term performance.
              </p>
            </div>

            {/* Right: Actions */}
            <div className="flex flex-wrap sm:flex-nowrap gap-4 items-center w-full lg:w-auto mt-4 lg:mt-0 flex-shrink-0">
              <Link
                href="#contact"
                className="group/btn relative flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-xl bg-brand-red hover:bg-white text-white hover:text-brand-navy font-display font-bold tracking-wider text-xs uppercase shadow-lg shadow-red-900/10 transition-all duration-300 whitespace-nowrap"
              >
                <span>Get a Quote</span>
                <svg className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
              <Link
                href="#resources"
                className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-xl border border-white/25 hover:border-white/50 text-white font-display font-bold tracking-wider text-xs uppercase hover:bg-white/5 transition-all duration-300 whitespace-nowrap"
              >
                <span>Download Catalogue</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
