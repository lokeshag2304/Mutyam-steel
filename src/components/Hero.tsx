"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/translations/homepage";

// ── Hero specific translations defined locally to prevent proto stream/UTF-8 issues ──
const HERO_TRANSLATIONS = {
  Eng: {
    heroTag: "AUTHORISED DISTRIBUTOR OF",
    heroStaticDesc: "Premium quality Tata Steel products, delivered with strength, reliability and commitment across Telangana & Andhra Pradesh.",
    slides: [
      { line1: "STRONGER STEEL.", line2: "STRONGER TOMORROW.", line3: "BUILT ON TRUST." },
      { line1: "STRENGTH DELIVERED.", line2: "TRUST DISTRIBUTED.", line3: "MUTYAM COMMITMENT." },
      { line1: "MASSIVE INVENTORY.", line2: "READY FOR SUPPLY.", line3: "DELIVERED ON TIME." }
    ],
    stat1Label: "YEARS OF EXCELLENCE",
    stat2Label: "TRUSTED DEALERS",
    stat3Label: "SUCCESSFUL DELIVERIES",
    stat4Label: "STATES COVERED"
  },
  Hindi: {
    heroTag: "अधिकृत वितरक",
    heroStaticDesc: "तेलंगाना और आंध्र प्रदेश में ताकत, विश्वसनीयता और प्रतिबद्धता के साथ वितरित प्रीमियम गुणवत्ता वाले टाटा स्टील उत्पाद।",
    slides: [
      { line1: "मजबूत स्टील।", line2: "मजबूत कल।", line3: "भरोसे पर निर्मित।" },
      { line1: "ताकत प्रदान की।", line2: "भरोसा वितरित।", line3: "मुत्यम का संकल्प।" },
      { line1: "विशाल स्टॉक।", line2: "आपूर्ति के लिए तैयार।", line3: "समय पर डिलीवरी।" }
    ],
    stat1Label: "वर्षों की उत्कृष्टता",
    stat2Label: "विश्वसनीय डीलर",
    stat3Label: "सफल डिलीवरी",
    stat4Label: "कवर किए गए राज्य"
  },
  Telugu: {
    heroTag: "అధికారిక పంపిణీదారులు",
    heroStaticDesc: "తెలంగాణ & ఆంధ్రప్రదేశ్ వ్యాప్తంగా బలం, విశ్వసనీయత మరియు నిబద్ధతతో అందించబడే ప్రీమియం నాణ్యత గల టాటా స్టీల్ ఉత్పత్తులు.",
    slides: [
      { line1: "బలమైన స్టీల్.", line2: "బలమైన రేపు.", line3: "నమ్మకంతో నిర్మించబడింది." },
      { line1: "బలం అందించబడింది.", line2: "నమ్మకం పంపిణీ చేయబడింది.", line3: "ముత్యం నిబద్ధత." },
      { line1: "భారీ నిల్వ.", line2: "సరఫరాకు సిద్ధంగా ఉంది.", line3: "సమయానికి రవాణా." }
    ],
    stat1Label: "సంవత్సరాల విశిష్టత",
    stat2Label: "విశ్వసనీయ డీలర్లు",
    stat3Label: "విజయవంతమైన డెలివరీలు",
    stat4Label: "కవర్ చేయబడిన రాష్ట్రాలు"
  },
  Tamil: {
    heroTag: "அங்கீகரிக்கப்பட்ட விநியோகஸ்தர்",
    heroStaticDesc: "தெலுங்கானா & ஆந்திரா முழுவதும் வலிமை, நம்பகத்தன்மை மற்றும் அர்ப்பணிப்புடன் வழங்கப்படும் பிரீமியம் தரமான டாடா ஸ்டீல் தயாரிப்புகள்.",
    slides: [
      { line1: "வலுவான எஃகு.", line2: "வலுவான நாளை.", line3: "நம்பிக்கையின் அடிப்படை." },
      { line1: "வலிமை வழங்கப்பட்டது.", line2: "நம்பிக்கை விநியோகிக்கப்பட்டது.", line3: "முத்யம் அர்ப்பணிப்பு." },
      { line1: "பெரிய இருப்பு.", line2: "விநியோகத்திற்கு தயார்.", line3: "சரியான நேர விநியோகம்." }
    ],
    stat1Label: "ஆண்டுகால சிறப்பு",
    stat2Label: "நம்பகமான விநியோகஸ்தர்கள்",
    stat3Label: "வெற்றிகரமான விநியோகங்கள்",
    stat4Label: "உள்ளடக்கிய மாநிலங்கள்"
  }
};

// ── Slide Assets Config ──
interface SlideAsset {
  id: number;
  image?: string;
  video?: string;
}

const SLIDE_ASSETS: SlideAsset[] = [
  { id: 0, image: "/structura-steel.png" },
  { id: 1, image: "/rebar_hero_bg.png" },
  { id: 2, image: "/gi-pipes.png" }
];

// ── Custom SVG Icons ──
const TataEmblem = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 122.88 65" fill="currentColor" className={className}>
    <path d="M52.93,29.1c.75-5.07.65-7.72-6.78-7.31A162.78,162.78,0,0,0,16,25.73a21.3,21.3,0,0,0-.61,5c0,5.83,2.38,11.47,6.86,16.32a42.94,42.94,0,0,0,16.6,10.56,59.1,59.1,0,0,0,7.73,2.25c.5-2,3.68-15,6.2-30l.11-.78Zm54-3.37a162.8,162.8,0,0,0-30.1-3.94C69.38,21.38,69.29,24,70,29.1l.18,1.15C72.7,45,75.8,57.71,76.34,59.87c18.11-4.14,31.18-15.62,31.18-29.11a21.83,21.83,0,0,0-.6-5ZM105,20.65a27.52,27.52,0,0,0-4.37-6.21A42.83,42.83,0,0,0,84.07,3.88,65.67,65.67,0,0,0,61.48,0,65.59,65.59,0,0,0,38.89,3.88a42.94,42.94,0,0,0-16.6,10.56,27.61,27.61,0,0,0-4.37,6.21c8.84-2.13,24-5,38-5.26a3.36,3.36,0,0,1,2.9,1.19c.75.94.7,4.32.68,5.83l-.4,39.06c.79,0,1.58.05,2.38.05s1.6,0,2.39,0l-.4-39.07c0-1.51-.08-4.89.67-5.83A3.39,3.39,0,0,1,67,15.39c14,.3,29.15,3.12,38,5.26Z" />
  </svg>
);

const TataTextLogo = ({ className = "h-3" }: { className?: string }) => (
  <svg viewBox="0 76.92 122.88 30.64" fill="currentColor" className={className}>
    <path d="M0,76.92H29.58v9H21.1v21.63H8.77V85.93H0v-9Z" />
    <path d="M44.56,89.3l-6.22,18.26H26.5L38.11,76.92H51l11.89,30.64h-12L44.56,89.3Z" />
    <path d="M60,76.92H89.61v9H81.12v21.63H68.8V85.93H60v-9Z" />
    <path d="M104.6,89.3l-6.24,18.26H86.53L98.14,76.92H111l11.89,30.64h-12L104.6,89.3Z" />
  </svg>
);

const TataSteelCampaignLogo = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M 50,55 L 50,85" stroke="#555555" strokeWidth="8" strokeLinecap="round" />
    <circle cx="38" cy="38" r="22" fill="#3CA55C" opacity="0.95" />
    <circle cx="62" cy="38" r="22" fill="#0096EB" opacity="0.95" />
    <circle cx="34" cy="60" r="22" fill="#FF7800" opacity="0.95" />
    <circle cx="60" cy="62" r="22" fill="#E61E1E" opacity="0.95" />
  </svg>
);

const AwardIcon = ({ className = "w-5 h-5 sm:w-6 h-6 text-[#D7261E]" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <circle cx="12" cy="10" r="6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 4v12M8 8h8" strokeLinecap="round" strokeLinejoin="round" className="opacity-40" />
    <path d="M9 15.5L6 21l6-2 6 2-3-5.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const UsersIcon = ({ className = "w-5 h-5 sm:w-6 h-6 text-[#D7261E]" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.109A11.386 11.386 0 0 1 12.625 20H12m0-11a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM3.75 18a8.25 8.25 0 0 1 13.5 0M12 13a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />
  </svg>
);

const TruckIcon = ({ className = "w-5 h-5 sm:w-6 h-6 text-[#D7261E]" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0ZM19.5 18.75a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6h11.25v10.5H3.75zM15 9h5.25L21.75 13.5v3H15" />
  </svg>
);

const MapIcon = ({ className = "w-5 h-5 sm:w-6 h-6 text-[#D7261E]" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
  </svg>
);

// Headline Animation Variants
const textContainerVariants: any = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } }
};

const textLineVariants: any = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
};

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const { language } = useLanguage();
  const [isLightMode, setIsLightMode] = useState(false);

  // Sync with document element class (light-mode)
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

  const tHero = HERO_TRANSLATIONS[language as keyof typeof HERO_TRANSLATIONS] || HERO_TRANSLATIONS.Eng;
  const slideText = tHero.slides[current];
  const slideAsset = SLIDE_ASSETS[current];

  // ── Synchronized Autoplay & Progress Timer ──
  useEffect(() => {
    const tickTime = 50; // ms
    const duration = 6000; // ms
    const increment = 100 / (duration / tickTime);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrent((curr) => (curr + 1) % 3);
          return 0;
        }
        return prev + increment;
      });
    }, tickTime);

    return () => clearInterval(interval);
  }, []);

  const goToSlide = (idx: number) => {
    setCurrent(idx);
    setProgress(0);
  };

  return (
    <section className={`relative w-full h-screen overflow-hidden select-none transition-colors duration-500 ${isLightMode ? "bg-[#ebf4fc]" : "bg-[#050B14]"}`}>

      {/* Ambient bottom-left lighting glow (z-12) to fill empty space and soften visual hierarchy */}
      <div className={`absolute bottom-[-120px] left-[-120px] w-[350px] h-[350px] rounded-full blur-[110px] pointer-events-none z-12 transition-all duration-500 ${isLightMode ? "bg-[#005A9C]/5" : "bg-[#D7261E]/8"}`} />

      {/* ── BACKGROUND CAROUSEL (z-10) ──────────────────────────────────────── */}
      <div className={`absolute inset-0 z-10 w-full h-full overflow-hidden transition-colors duration-500 ${isLightMode ? "bg-[#ebf4fc]" : "bg-[#050B14]"}`}>
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 w-full h-full overflow-hidden"
          >
            {slideAsset.video ? (
              <video
                src={slideAsset.video}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover scale-[1.03]"
              />
            ) : (
              <motion.div
                initial={{ scale: 1.02 }}
                animate={{ scale: 1.08 }}
                transition={{ duration: 7, ease: "linear" }}
                className={`w-full h-full bg-cover bg-center transition-all duration-500 ${isLightMode
                  ? (slideAsset.image === "/gi-pipes.png"
                    ? "brightness-[0.5] contrast-[1.25] saturate-[1.0]"
                    : "brightness-[1.05] contrast-[1.15] saturate-[0.9]")
                  : "brightness-[1.2] contrast-[1.25] saturate-[1.1]"
                  }`}
                style={{
                  backgroundImage: `url('${slideAsset.image}')`,
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Darkened/Blue ambient vignette overlay on background to match mockup tones */}
        <div className={`absolute inset-0 z-11 pointer-events-none transition-all duration-500 ${isLightMode ? "bg-white/15 lg:bg-white/25" : "bg-black/65 lg:bg-black/60"}`} />
      </div>

      {/* ── GRADIENT OVERLAY (z-15) ─────────────────────────── */}
      <div className={`absolute inset-0 z-15 pointer-events-none transition-all duration-500 ${
        isLightMode 
          ? "bg-gradient-to-b from-white/80 via-white/45 to-white/80 lg:bg-gradient-to-r lg:from-white lg:via-white/70 lg:to-transparent" 
          : "bg-gradient-to-b from-black/90 via-black/55 to-black/85 lg:bg-gradient-to-r lg:from-black/95 lg:via-black/60 lg:to-transparent"
      }`} />

      {/* ── LEFT PANEL CONTENT (z-20) ───────────────────────────────────────── */}
      <div className="absolute left-0 top-0 bottom-0 z-20 w-full lg:w-[65%] flex flex-col justify-start lg:justify-center pl-[22px] sm:pl-[24px] lg:pl-[50px] xl:pl-[98px] pr-6 sm:pr-12 lg:pr-20 xl:pr-32 pt-[90px] lg:pt-24 pb-8 lg:pb-0 select-none pointer-events-none">

        <div className="max-w-[720px] w-full flex flex-col pointer-events-auto">

          <div className={`inline-flex items-center border rounded-full px-2.5 py-1 sm:px-4 sm:py-1.5 backdrop-blur-md w-fit mb-6 sm:mb-6 transition-all duration-300 select-none hover:scale-[1.02] shadow-sm
            ${isLightMode 
              ? "border-[#005A9C]/15 bg-white/80 shadow-[0_4px_20px_rgba(0,90,156,0.04)] hover:border-[#005A9C]/35" 
              : "border-white/10 bg-black/40 shadow-[0_4px_24px_rgba(0,0,0,0.25)] hover:border-[#D7261E]/30"
            }`}
          >
            <span className={`text-[9.5px] min-[360px]:text-[11px] sm:text-[10.5px] font-black tracking-[0.18em] uppercase transition-colors duration-300 ${isLightMode ? "text-slate-900" : "text-white"}`}>
              {tHero.heroTag}
            </span>
            <div className="h-3 w-[1.5px] mx-2 sm:mx-3.5 bg-[#D7261E] rounded-full opacity-80" />
            <div className="flex items-center gap-2 sm:gap-3.5">
              <TataEmblem className={`w-[32px] sm:w-[40px] h-auto transition-colors duration-300 ${isLightMode ? "text-[#005A9C]" : "text-white"}`} />
              <span className={`font-sans font-black text-[10px] min-[360px]:text-[11.5px] sm:text-[11.5px] tracking-[0.06em] transition-colors duration-300 ${isLightMode ? "text-[#005A9C]" : "text-white"}`}>
                TATA STEEL
              </span>
            </div>
          </div>

          {/* Bold stacked geometric Headlines (reduced size to prevent wrapping) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              variants={textContainerVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-1 py-1"
            >
              <div className="overflow-hidden py-0.5">
                <motion.h1
                  variants={textLineVariants}
                  className={`font-sans font-black tracking-tight text-left uppercase text-[26px] min-[360px]:text-[32px] sm:text-[40px] md:text-[45px] lg:text-[52px] xl:text-[56px] leading-[0.95] transition-colors duration-300 ${isLightMode ? "text-[#050B14]" : "text-white"}`}
                >
                  {slideText.line1}
                </motion.h1>
              </div>

              <div className="overflow-hidden py-0.5">
                <motion.h1
                  variants={textLineVariants}
                  className={`font-sans font-black tracking-tight text-left uppercase text-[26px] min-[360px]:text-[32px] sm:text-[40px] md:text-[45px] lg:text-[52px] xl:text-[56px] leading-[0.95] transition-colors duration-300 ${isLightMode ? "text-[#050B14]" : "text-white"}`}
                >
                  {slideText.line2}
                </motion.h1>
              </div>

              <div className="overflow-hidden py-0.5">
                <motion.h1
                  variants={textLineVariants}
                  className={`font-sans font-black tracking-tight text-left uppercase text-[26px] min-[360px]:text-[32px] sm:text-[40px] md:text-[45px] lg:text-[52px] xl:text-[56px] leading-[0.95] text-[#D7261E]`}
                >
                  {slideText.line3}
                </motion.h1>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Description Copy */}
          <p className={`font-sans font-bold text-[14px] sm:text-[16px] md:text-sm max-w-[460px] leading-relaxed mt-6 sm:mt-6 transition-colors duration-300 ${isLightMode ? "text-black/85" : "text-white/85"}`}>
            {tHero.heroStaticDesc}
          </p>

          {/* CTA Rectangular Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 mt-6 sm:mt-6">
            <button className="group h-[42px] px-5 bg-[#D7261E] hover:bg-[#b01e18] text-[11.5px] font-black tracking-[0.1em] uppercase transition-all duration-300 rounded-[6px] flex items-center justify-center gap-2 cursor-pointer focus:outline-none text-white shadow-lg border border-[#D7261E]">
              <span>{translations[language].exploreProducts}</span>
              <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>

            <button className={`group h-[42px] px-5 border text-[11.5px] font-black tracking-[0.1em] uppercase transition-all duration-300 rounded-[6px] flex items-center justify-center gap-2 cursor-pointer focus:outline-none bg-transparent ${isLightMode ? "border-black/25 text-black hover:border-black/60 hover:bg-black/5" : "border-white/20 text-white hover:border-white/50 hover:bg-white/5"}`}>
              <span>{translations[language].getQuote}</span>
              <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>

          {/* Stats & Navigation Grouped directly below CTA buttons */}
          <div className={`flex flex-col gap-5 sm:gap-6 mt-9 sm:mt-8 pt-5 sm:pt-5 border-t w-full transition-colors duration-300 ${isLightMode ? "border-black/10" : "border-white/10"}`}>

            {/* Horizontal Statistics Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 w-full gap-x-2 gap-y-4 sm:gap-3 md:gap-4 items-center">
              {/* Stat 1 */}
              <div className={`flex items-center gap-1.5 sm:gap-2.5 pr-1 sm:pr-3 md:pr-4 border-r h-full transition-colors duration-300 ${isLightMode ? "border-black/10" : "border-white/10"}`}>
                <AwardIcon />
                <div className="flex flex-col min-w-0">
                  <span className={`text-[20px] sm:text-[20px] md:text-xl font-black leading-tight transition-colors duration-300 ${isLightMode ? "text-[#050B14]" : "text-white"}`}>25+</span>
                  <span className={`text-[10px] min-[360px]:text-[11.5px] sm:text-[10.5px] md:text-[11px] uppercase tracking-wider font-black leading-normal break-words transition-colors duration-300 ${isLightMode ? "text-slate-800" : "text-slate-200"}`}>
                    {tHero.stat1Label}
                  </span>
                </div>
              </div>

              {/* Stat 2 */}
              <div className={`flex items-center gap-1.5 sm:gap-2.5 pr-1 sm:pr-3 md:pr-4 border-r-0 sm:border-r h-full transition-colors duration-300 ${isLightMode ? "border-black/10" : "border-white/10"}`}>
                <UsersIcon />
                <div className="flex flex-col min-w-0">
                  <span className={`text-[20px] sm:text-[20px] md:text-xl font-black leading-tight transition-colors duration-300 ${isLightMode ? "text-[#050B14]" : "text-white"}`}>500+</span>
                  <span className={`text-[10px] min-[360px]:text-[11.5px] sm:text-[10.5px] md:text-[11px] uppercase tracking-wider font-black leading-normal break-words transition-colors duration-300 ${isLightMode ? "text-slate-800" : "text-slate-200"}`}>
                    {tHero.stat2Label}
                  </span>
                </div>
              </div>

              {/* Stat 3 */}
              <div className={`flex items-center gap-1.5 sm:gap-2.5 pr-1 sm:pr-3 md:pr-4 border-r h-full transition-colors duration-300 ${isLightMode ? "border-black/10" : "border-white/10"}`}>
                <TruckIcon />
                <div className="flex flex-col min-w-0">
                  <span className={`text-[20px] sm:text-[20px] md:text-xl font-black leading-tight transition-colors duration-300 ${isLightMode ? "text-[#050B14]" : "text-white"}`}>10K+</span>
                  <span className={`text-[10px] min-[360px]:text-[11.5px] sm:text-[10.5px] md:text-[11px] uppercase tracking-wider font-black leading-normal break-words transition-colors duration-300 ${isLightMode ? "text-slate-800" : "text-slate-200"}`}>
                    {tHero.stat3Label}
                  </span>
                </div>
              </div>

              {/* Stat 4 */}
              <div className="flex items-center gap-1.5 sm:gap-2.5 h-full">
                <MapIcon />
                <div className="flex flex-col min-w-0">
                  <span className={`text-[20px] sm:text-[20px] md:text-xl font-black leading-tight transition-colors duration-300 ${isLightMode ? "text-[#050B14]" : "text-white"}`}>2</span>
                  <span className={`text-[10px] min-[360px]:text-[11.5px] sm:text-[10.5px] md:text-[11px] uppercase tracking-wider font-black leading-normal break-words transition-colors duration-300 ${isLightMode ? "text-slate-800" : "text-slate-200"}`}>
                    {tHero.stat4Label}
                  </span>
                </div>
              </div>
            </div>

            {/* Carousel segmented controls */}
            <div className="flex items-center gap-5 w-full select-none">
              {/* Counter */}
              <div className="font-sans text-xs font-bold tracking-wider">
                <span className="text-[#D7261E]">{String(current + 1).padStart(2, "0")}</span>
                <span className={`mx-1 transition-colors duration-300 ${isLightMode ? "text-black/20" : "text-white/30"}`}>/</span>
                <span className={`transition-colors duration-300 ${isLightMode ? "text-black/60" : "text-white/60"}`}>03</span>
              </div>

              {/* Navigation Chevrons */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => goToSlide((current - 1 + 3) % 3)}
                  className={`w-7.5 h-7.5 rounded-full border flex items-center justify-center transition-all duration-300 cursor-pointer focus:outline-none ${isLightMode ? "border-black/20 text-black/80 hover:bg-black/5 hover:border-black" : "border-white/20 text-white/80 hover:bg-white/5 hover:border-white"}`}
                  aria-label="Previous Slide"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                  </svg>
                </button>

                <button
                  onClick={() => goToSlide((current + 1) % 3)}
                  className={`w-7.5 h-7.5 rounded-full border flex items-center justify-center transition-all duration-300 cursor-pointer focus:outline-none ${isLightMode ? "border-black/20 text-black/80 hover:bg-black/5 hover:border-black" : "border-white/20 text-white/80 hover:bg-white/5 hover:border-white"}`}
                  aria-label="Next Slide"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </button>
              </div>

              {/* Step-segmented Progress Bar */}
              <div className="flex items-center gap-1.5 h-[2.5px]">
                <div className={`h-full w-10 rounded-full transition-all duration-300 ${current === 0 ? "bg-[#D7261E]" : (isLightMode ? "bg-black/15" : "bg-white/15")}`} />
                <div className={`h-full w-10 rounded-full transition-all duration-300 ${current === 1 ? "bg-[#D7261E]" : (isLightMode ? "bg-black/15" : "bg-white/15")}`} />
                <div className={`h-full w-10 rounded-full transition-all duration-300 ${current === 2 ? "bg-[#D7261E]" : (isLightMode ? "bg-black/15" : "bg-white/15")}`} />
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* ── FLOATING ACTIONS PANEL ON THE RIGHT EDGE (z-20) ──────────────────── */}
      <div className={`hidden lg:flex absolute right-6 top-[calc(50%+60px)] -translate-y-1/2 z-20 flex-col items-center border rounded-[16px] p-1.5 backdrop-blur-xl select-none transition-all duration-500 w-[100px]
        ${isLightMode
          ? "bg-white/40 border-white/50 shadow-[0_8px_32px_0_rgba(31,38,135,0.06),inset_0_1.5px_0_0_rgba(255,255,255,0.7)]"
          : "bg-[#050B14]/35 border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37),inset_0_1.5px_0_0_rgba(255,255,255,0.15)]"
        }`}
      >

        {/* Download Catalogue */}
        <button className={`group w-full flex flex-col items-center gap-1.5 py-4 cursor-pointer rounded-t-[12px] transition-all duration-300 text-center ${isLightMode ? "hover:bg-white/50" : "hover:bg-white/10"}`}>
          <svg className={`w-5 h-5 transition-colors duration-300 ${isLightMode ? "text-black/65 group-hover:text-[#D7261E]" : "text-white/60 group-hover:text-[#D7261E]"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
          </svg>
          <span className={`text-[9px] font-sans font-bold uppercase tracking-wider leading-tight px-1 transition-colors duration-300 ${isLightMode ? "text-black/65 group-hover:text-[#050B14]" : "text-white/60 group-hover:text-white"}`}>
            DOWNLOAD<br />CATALOGUE
          </span>
        </button>

        {/* Divider */}
        <div className={`w-4/5 h-[1px] transition-colors duration-300 ${isLightMode ? "bg-white/40" : "bg-white/5"}`} />

        {/* Locate Dealer */}
        <button className={`group w-full flex flex-col items-center gap-1.5 py-4 cursor-pointer transition-all duration-300 text-center ${isLightMode ? "hover:bg-white/50" : "hover:bg-white/10"}`}>
          <svg className={`w-5 h-5 transition-colors duration-300 ${isLightMode ? "text-black/65 group-hover:text-[#D7261E]" : "text-white/60 group-hover:text-[#D7261E]"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
          </svg>
          <span className={`text-[9px] font-sans font-bold uppercase tracking-wider leading-tight px-1 transition-colors duration-300 ${isLightMode ? "text-black/65 group-hover:text-[#050B14]" : "text-white/60 group-hover:text-white"}`}>
            LOCATE<br />DEALER
          </span>
        </button>

        {/* Divider */}
        <div className={`w-4/5 h-[1px] transition-colors duration-300 ${isLightMode ? "bg-white/40" : "bg-white/5"}`} />

        {/* Call Us Now */}
        <button className={`group w-full flex flex-col items-center gap-1.5 py-4 cursor-pointer rounded-b-[12px] transition-all duration-300 text-center ${isLightMode ? "hover:bg-white/50" : "hover:bg-white/10"}`}>
          <svg className={`w-5 h-5 transition-colors duration-300 ${isLightMode ? "text-black/65 group-hover:text-[#D7261E]" : "text-white/60 group-hover:text-[#D7261E]"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.824-1.802-5.122-4.1-6.924-6.924l1.293-.97a1.125 1.125 0 0 0 .417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
          </svg>
          <span className={`text-[9px] font-sans font-bold uppercase tracking-wider leading-tight px-1 transition-colors duration-300 ${isLightMode ? "text-black/65 group-hover:text-[#050B14]" : "text-white/60 group-hover:text-white"}`}>
            CALL US NOW
          </span>
        </button>
      </div>

      {/* ── TATA STEEL BRAND CARD (z-20) ─────────────────────────────────────── */}
      <div className={`hidden lg:flex absolute right-6 top-[115px] z-20 rounded-[12px] px-3 py-3 flex-col items-center gap-1.5 border select-none pointer-events-auto w-[180px] transition-all duration-300 ${isLightMode ? "bg-white/95 border-black/10 shadow-xl" : "bg-white border-black/5 shadow-2xl"}`}>
        {/* Tata Steel Logo Row */}
        <div className="flex items-center gap-1.5">
          <TataTextLogo className="h-[13.5px] text-[#005A9C]" />
          <span className="font-sans font-extrabold text-[13.5px] tracking-[0.02em] text-[#005A9C] uppercase leading-none">
            STEEL
          </span>
        </div>
        {/* Campaign Tagline Row */}
        <div className="flex items-center gap-1.5 mt-0.5">
          <TataSteelCampaignLogo className="w-4.5 h-4.5 flex-shrink-0" />
          <span className="font-sans font-extrabold text-[11.5px] text-[#222222] tracking-tighter whitespace-nowrap">
            #WeAlsoMakeTomorrow
          </span>
        </div>
      </div>

    </section>
  );
}
