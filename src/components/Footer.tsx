"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <div className="relative pb-2.5 mb-6 flex flex-col items-center lg:items-start select-none">
    <h4 className="font-sans font-semibold text-[18px] tracking-wider text-white uppercase">
      {children}
    </h4>
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 w-8 h-[2.5px] bg-[#E53935] rounded-full" />
  </div>
);



export default function Footer() {
  const [mounted, setMounted] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [isLightMode, setIsLightMode] = useState(false);

  // Accessibility States
  const [textScale, setTextScale] = useState(1.0);
  const [grayscale, setGrayscale] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [negativeContrast, setNegativeContrast] = useState(false);
  const [lightBackground, setLightBackground] = useState(false);
  const [linksUnderline, setLinksUnderline] = useState(false);
  const [readableFont, setReadableFont] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Sync with light/dark theme class on HTML element
  useEffect(() => {
    if (!mounted) return;
    const checkTheme = () => {
      setIsLightMode(document.documentElement.classList.contains("light-mode"));
    };
    checkTheme();

    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"]
    });
    return () => observer.disconnect();
  }, [mounted]);

  // Load accessibility settings from localStorage
  useEffect(() => {
    if (!mounted) return;
    try {
      const storedScale = localStorage.getItem("mutyam-accessibility-text-scale");
      if (storedScale) {
        const val = parseFloat(storedScale);
        if (!isNaN(val)) setTextScale(val);
      }
      setGrayscale(localStorage.getItem("mutyam-accessibility-grayscale") === "true");
      setHighContrast(localStorage.getItem("mutyam-accessibility-high-contrast") === "true");
      setNegativeContrast(localStorage.getItem("mutyam-accessibility-negative-contrast") === "true");
      setLightBackground(localStorage.getItem("mutyam-accessibility-light-bg") === "true");
      setLinksUnderline(localStorage.getItem("mutyam-accessibility-links-underline") === "true");
      setReadableFont(localStorage.getItem("mutyam-accessibility-readable-font") === "true");
    } catch (e) {
      console.error("Error loading accessibility settings", e);
    }
  }, [mounted]);

  // Inject CSS styles for accessibility and apply toggles
  useEffect(() => {
    if (!mounted) return;

    let styleEl = document.getElementById("accessibility-styles");
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = "accessibility-styles";
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = `
      .accessibility-grayscale {
        filter: grayscale(100%) !important;
      }
      .accessibility-high-contrast {
        filter: contrast(175%) saturate(120%) !important;
      }
      .accessibility-negative-contrast {
        filter: invert(100%) hue-rotate(180deg) !important;
      }
      .accessibility-negative-contrast img,
      .accessibility-negative-contrast video,
      .accessibility-negative-contrast iframe,
      .accessibility-negative-contrast svg {
        filter: invert(100%) hue-rotate(180deg) !important;
      }
      .accessibility-light-bg,
      .accessibility-light-bg body,
      .accessibility-light-bg main,
      .accessibility-light-bg section,
      .accessibility-light-bg header,
      .accessibility-light-bg footer,
      .accessibility-light-bg div:not(.accessibility-exclude):not(.accessibility-exclude *),
      .accessibility-light-bg article,
      .accessibility-light-bg nav {
        background-color: #ffffff !important;
        background-image: none !important;
        color: #111111 !important;
        border-color: #e2e8f0 !important;
      }
      .accessibility-light-bg p,
      .accessibility-light-bg span:not(.accessibility-exclude):not(.accessibility-exclude *),
      .accessibility-light-bg a:not(.accessibility-exclude),
      .accessibility-light-bg h1,
      .accessibility-light-bg h2,
      .accessibility-light-bg h3,
      .accessibility-light-bg h4,
      .accessibility-light-bg h5,
      .accessibility-light-bg h6,
      .accessibility-light-bg li,
      .accessibility-light-bg button:not(.accessibility-exclude):not(.accessibility-exclude *) {
        color: #111111 !important;
      }
      .accessibility-light-bg a:not(.accessibility-exclude) {
        color: #005a9c !important;
        text-decoration: underline !important;
      }
      .accessibility-links-underline a {
        text-decoration: underline !important;
      }
      .accessibility-readable-font,
      .accessibility-readable-font * {
        font-family: Arial, Helvetica, sans-serif !important;
      }
    `;

    const html = document.documentElement;

    if (grayscale) html.classList.add("accessibility-grayscale");
    else html.classList.remove("accessibility-grayscale");

    if (highContrast) html.classList.add("accessibility-high-contrast");
    else html.classList.remove("accessibility-high-contrast");

    if (negativeContrast) html.classList.add("accessibility-negative-contrast");
    else html.classList.remove("accessibility-negative-contrast");

    if (lightBackground) html.classList.add("accessibility-light-bg");
    else html.classList.remove("accessibility-light-bg");

    if (linksUnderline) html.classList.add("accessibility-links-underline");
    else html.classList.remove("accessibility-links-underline");

    if (readableFont) html.classList.add("accessibility-readable-font");
    else html.classList.remove("accessibility-readable-font");

    if (textScale === 1.0) {
      html.style.removeProperty("font-size");
      document.body.style.removeProperty("zoom");
    } else {
      html.style.fontSize = `${textScale * 100}%`;
      document.body.style.zoom = textScale.toString();
    }

    try {
      localStorage.setItem("mutyam-accessibility-text-scale", textScale.toString());
      localStorage.setItem("mutyam-accessibility-grayscale", grayscale.toString());
      localStorage.setItem("mutyam-accessibility-high-contrast", highContrast.toString());
      localStorage.setItem("mutyam-accessibility-negative-contrast", negativeContrast.toString());
      localStorage.setItem("mutyam-accessibility-light-bg", lightBackground.toString());
      localStorage.setItem("mutyam-accessibility-links-underline", linksUnderline.toString());
      localStorage.setItem("mutyam-accessibility-readable-font", readableFont.toString());
    } catch (e) {
      console.error("Error saving accessibility settings", e);
    }
  }, [mounted, textScale, grayscale, highContrast, negativeContrast, lightBackground, linksUnderline, readableFont]);

  // Click outside to close accessibility menu
  useEffect(() => {
    if (!showMenu) return;
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest(".accessibility-container")) {
        setShowMenu(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [showMenu]);

  const handleReset = () => {
    setTextScale(1.0);
    setGrayscale(false);
    setHighContrast(false);
    setNegativeContrast(false);
    setLightBackground(false);
    setLinksUnderline(false);
    setReadableFont(false);
  };

  const quickLinks = [
    { label: "Home", href: "#" },
    { label: "About Us", href: "#about" },
    { label: "Products", href: "#products" },
    { label: "Industries", href: "#industries" },
    { label: "Why Mutyam Steel", href: "#why-choose-us" },
    { label: "Dealers", href: "#network" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact Us", href: "/contact" },
  ];

  const productsLinks = [
    { label: "Tata Structura Steel", href: "#products-structura" },
    { label: "Tata Wiron", href: "#products-wiron" },
    { label: "GI Pipes", href: "#products-gi" },
    { label: "GP Pipes", href: "#products-gp" },
    { label: "MS Pipes", href: "#products-ms" },
  ];

  const industriesLinks = [
    { label: "Infrastructure", href: "#ind-infra" },
    { label: "Residential", href: "#ind-residential" },
    { label: "Industrial", href: "#ind-industrial" },
    { label: "Commercial", href: "#ind-commercial" },
    { label: "Agriculture", href: "#ind-agri" },
  ];

  const socialLinks = [
    {
      label: "Facebook",
      href: "#",
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
          <path d="M9 8H7v3h2v9h4v-9h3.61L17 8h-4V6.707c0-.955.244-1.293 1.138-1.293H17V2h-3.897C9.812 2 9 3.657 9 5.897V8z" />
        </svg>
      ),
    },
    {
      label: "Instagram",
      href: "#",
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      href: "#",
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
    {
      label: "YouTube",
      href: "#",
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
          <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 002.11-2.11c.502-1.87.502-5.837.502-5.837s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
  ];

  if (!mounted) return null;

  return (
    <>
      <motion.footer
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
        className="relative overflow-hidden pt-12 pb-8 text-slate-300 font-sans z-10 w-full"
        style={{
          background: "linear-gradient(135deg, #071827 0%, #020812 100%)"
        }}
      >
        <div
          className="absolute inset-0 z-0 pointer-events-none opacity-[0.03] select-none"
          style={{
            backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
          `,
            backgroundSize: "50px 50px"
          }}
        />

        <div className="absolute inset-0 z-0 opacity-[0.025] pointer-events-none select-none">
          <svg className="w-full h-full" viewBox="0 0 1440 600" preserveAspectRatio="none" fill="none" stroke="rgba(0, 122, 255, 0.2)" strokeWidth="1">
            <path d="M 0 100 L 1440 100 M 0 300 L 1440 300 M 0 500 L 1440 500" strokeDasharray="5 5" />
            <path d="M 120 100 L 240 300 L 360 100 L 480 300 L 600 100 L 720 300 L 840 100 L 960 300 L 1080 100 L 1200 300 L 1320 100 L 1440 300" />
            <path d="M 0 300 L 120 500 L 240 300 L 360 500 L 480 300 L 600 500 L 720 300 L 840 500 L 960 300 L 1080 500 L 1200 300 L 1320 500 L 1440 300" />
            <path d="M 120 100 L 120 500 M 360 100 L 360 500 M 600 100 L 600 500 M 840 100 L 840 500 M 1080 100 L 1080 500 M 1320 100 L 1320 500" />
          </svg>
        </div>

        <div className="absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full bg-[#E53935]/4 blur-[120px] pointer-events-none z-0" />

        <div className="w-full px-10 relative z-10">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-8 border-b border-white/[0.06]">

            <div className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col items-center lg:items-start text-center lg:text-left select-none">
              <Link href="/" className="group mb-5 inline-block lg:ml-10">
                <img src="/m2-logo-only.png" alt="Mutyam Steel Logo" className="h-[70px] w-auto object-contain transition-transform duration-500 group-hover:scale-105" />
              </Link>

              <h3 className="font-sans font-bold text-white text-[19px] tracking-wide mb-3">
                Mutyam Steel Pvt. Ltd.
              </h3>

              <p className="text-[15px] text-slate-400 leading-relaxed mb-4 max-w-sm lg:max-w-none">
                Authorised distributor of Tata Steel products across Telangana &amp; Andhra Pradesh.
              </p>

              <div className="font-sans font-bold text-[11.5px] tracking-[0.18em] text-white/50 uppercase select-none mb-6 flex items-center gap-2 flex-wrap justify-center lg:justify-start">
                <span>STRENGTH</span>
                <span className="text-[#E53935] font-black">|</span>
                <span>QUALITY</span>
                <span className="text-[#E53935] font-black">|</span>
                <span>RELIABILITY</span>
              </div>

              <div className="flex items-center gap-3 justify-center lg:justify-start">
                {socialLinks.map((item, idx) => (
                  <a
                    key={idx}
                    href={item.href}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 hover:text-white hover:border-[#E53935] hover:bg-[#E53935]/10 hover:shadow-[0_0_15px_rgba(229,57,53,0.3)] transition-all duration-300 transform hover:scale-110 cursor-pointer"
                    aria-label={item.label}
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>

            <div className="col-span-1 md:col-span-1 lg:col-span-2 flex flex-col items-center lg:items-start text-center lg:text-left">
              <SectionHeading>Quick Links</SectionHeading>
              <ul className="space-y-3.5 w-full flex flex-col items-center lg:items-start">
                {quickLinks.map((link, idx) => (
                  <li key={idx}>
                    <Link
                      href={link.href}
                      className="group flex items-center text-[15px] text-slate-400 hover:text-white transition-colors duration-300"
                    >
                      <span className="text-[#E53935] font-black mr-2 transform transition-transform duration-300 group-hover:translate-x-1 inline-block">
                        &gt;
                      </span>
                      <span className="transform transition-transform duration-300 group-hover:translate-x-0.5">
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-1 md:col-span-1 lg:col-span-2 flex flex-col items-center lg:items-start text-center lg:text-left">
              <SectionHeading>Products</SectionHeading>
              <ul className="space-y-3.5 w-full flex flex-col items-center lg:items-start">
                {productsLinks.map((link, idx) => (
                  <li key={idx}>
                    <Link
                      href={link.href}
                      className="group flex items-center text-[15px] text-slate-400 hover:text-white transition-colors duration-300"
                    >
                      <span className="text-[#E53935] font-black mr-2 transform transition-transform duration-300 group-hover:translate-x-1 inline-block">
                        &gt;
                      </span>
                      <span className="transform transition-transform duration-300 group-hover:translate-x-0.5">
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
                <li className="pt-2">
                  <Link
                    href="#products"
                    className="group inline-flex items-center gap-1 text-[15px] font-semibold text-[#E53935] hover:text-white transition-colors duration-300"
                  >
                    <span>View All Products</span>
                    <span className="transform transition-transform duration-300 group-hover:translate-x-1.5">
                      →
                    </span>
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-1 md:col-span-1 lg:col-span-2 flex flex-col items-center lg:items-start text-center lg:text-left">
              <SectionHeading>Industries</SectionHeading>
              <ul className="space-y-3.5 w-full flex flex-col items-center lg:items-start">
                {industriesLinks.map((link, idx) => (
                  <li key={idx}>
                    <Link
                      href={link.href}
                      className="group flex items-center text-[15px] text-slate-400 hover:text-white transition-colors duration-300"
                    >
                      <span className="text-[#E53935] font-black mr-2 transform transition-transform duration-300 group-hover:translate-x-1 inline-block">
                        &gt;
                      </span>
                      <span className="transform transition-transform duration-300 group-hover:translate-x-0.5">
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-1 md:col-span-1 lg:col-span-3 flex flex-col items-center lg:items-start text-center lg:text-left">
              <SectionHeading>Contact Us</SectionHeading>
              <div className="flex flex-col items-center lg:items-start gap-4 text-[15px] text-slate-400">
                <div className="flex items-start gap-3 w-full justify-center lg:justify-start">
                  <svg className="w-5 h-5 text-white/50 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <p className="leading-relaxed text-left">
                    Plot No: 2, Sagar &ldquo;X&rdquo; Road,<br />
                    L.B Nagar, Hyderabad &ndash; 500 074
                  </p>
                </div>
                <div className="flex items-center gap-3 w-full justify-center lg:justify-start">
                  <svg className="w-5 h-5 text-white/50 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:+917416725999" className="hover:text-white transition-colors duration-300 text-left">
                    +91 74167 25999
                  </a>
                </div>
                <div className="flex items-center gap-3 w-full justify-center lg:justify-start">
                  <svg className="w-5 h-5 text-white/50 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2-2v10a2 2 0 002 2z" />
                  </svg>
                  <a href="mailto:sales@mutyamsteel.com" className="hover:text-white transition-colors duration-300 text-left">
                    sales@mutyamsteel.com
                  </a>
                </div>
                <div className="flex items-center gap-3 w-full justify-center lg:justify-start">
                  <svg className="w-5 h-5 text-white/50 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-[14px] text-left">Mon &ndash; Sat : 9:00 AM &ndash; 6:00 PM</p>
                </div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Mutyam+Steel+Plot+No+2+Sagar+X+Road+LB+Nagar+Hyderabad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#E53935] hover:text-white transition-colors duration-300 mt-2"
                >
                  <span>Get Directions</span>
                  <span className="transform transition-transform duration-300 group-hover:translate-x-1.5">
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>
          <div className="pt-6 flex flex-col lg:flex-row items-center justify-between gap-6 text-[13px] text-slate-500 font-medium font-sans">
            <p className="text-center lg:text-left">
              &copy; 2026 Mutyam Steel Pvt. Ltd. All Rights Reserved.
            </p>

            <div className="flex items-center gap-3 sm:gap-4 flex-wrap justify-center text-slate-400">
              <Link href="#privacy" className="hover:text-white transition-colors duration-300">Privacy Policy</Link>
              <span className="text-slate-600">|</span>
              <Link href="#terms" className="hover:text-white transition-colors duration-300">Terms &amp; Conditions</Link>
              <span className="text-slate-600">|</span>
              <Link href="#cookie" className="hover:text-white transition-colors duration-300">Cookie Policy</Link>
              <span className="text-slate-600">|</span>
              <Link href="#sitemap" className="hover:text-white transition-colors duration-300">Sitemap</Link>
            </div>

            <div className="flex items-center gap-1.5 font-semibold text-slate-400 select-none text-[13px]">
              <span>Handicrafted with</span>
              <span className="text-[#E53935] animate-pulse">❤️</span>
              <span>by</span>
              <a
                href="https://flyingstars.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors duration-300"
              >
                <img
                  src="/fsi-logo-white.webp"
                  alt="Flyingstars Logo"
                  className="h-[14px] w-auto object-contain"
                />
                <span className="font-sans font-black tracking-wider text-[12px] text-slate-300 hover:text-white">Flyingstars</span>
              </a>
            </div>
          </div>
        </div>

      </motion.footer>
      {/* Floating Toggle Button (always on the right edge) */}
      <div className="fixed right-0 top-[calc(50%-130px)] -translate-y-1/2 z-50 select-none">
        <button
          onClick={() => setShowMenu(prev => !prev)}
          className="accessibility-exclude accessibility-menu-btn flex h-11 w-11 items-center justify-center bg-[#F1B31C] text-white shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-all duration-300 hover:scale-105 rounded-l-[8px] cursor-pointer border border-r-0 border-white/10 focus:outline-none"
          aria-label="Accessibility Menu"
        >
          {showMenu ? (
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <img
              src="/Accessibility-icon.webp"
              alt="Accessibility Logo"
              className="w-10 h-10 object-contain scale-110"
              style={{ filter: "invert(1)", mixBlendMode: "screen" }}
            />
          )}
        </button>
      </div>

      {/* Accessibility Menu Panel Wrapper */}
      <div className="fixed z-50 inset-0 pointer-events-none flex items-center justify-center p-4 sm:inset-auto sm:right-[48px] sm:top-[calc(50%-130px)] sm:-translate-y-1/2 sm:p-0 sm:w-auto sm:h-auto select-none">
        <AnimatePresence>
          {showMenu && (
            <>
              {/* Backdrop (mobile only) */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/55 backdrop-blur-xs z-40 pointer-events-auto sm:hidden"
                onClick={() => setShowMenu(false)}
              />
              
              <motion.div
                initial={{ opacity: 0, x: 20, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, scale: 0.95 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className={`accessibility-exclude accessibility-panel pointer-events-auto z-50 w-[85vw] max-w-[280px] rounded-xl border shadow-[0_10px_30px_rgba(0,0,0,0.15)] flex flex-col overflow-hidden font-sans ${isLightMode
                  ? "bg-white border-[#F1B31C] text-slate-800"
                  : "bg-[#07131f] border-[#F1B31C] text-slate-200"
                  }`}
              >
                {/* Title / Header */}
                <div className={`px-4 py-3 flex items-center gap-3 border-b ${isLightMode ? "border-slate-100 bg-slate-50" : "border-white/10 bg-[#0c1a2c]"
                  }`}>
                  <img
                    src="/Accessibility-icon.webp"
                    alt="Accessibility Logo"
                    className="w-5 h-5 object-contain"
                    style={{ filter: "invert(1)", mixBlendMode: "screen" }}
                  />
                  <span className="font-bold text-sm tracking-wide">Accessibility Tools</span>
                </div>

                {/* Tools list */}
                <div className="flex flex-col p-2 gap-1 max-h-[350px] overflow-y-auto">
                  {/* A+ */}
                  <button
                    onClick={() => setTextScale(prev => Math.min(1.3, prev + 0.1))}
                    className={`accessibility-btn-tool flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-left text-xs font-semibold transition-all cursor-pointer ${isLightMode
                      ? "hover:bg-slate-100 text-slate-700"
                      : "hover:bg-white/5 text-slate-200"
                      } ${textScale > 1.0 ? "text-[#F1B31C] font-bold" : ""}`}
                  >
                    <div className="flex items-center gap-3">
                      <svg className={`w-4 h-4 ${textScale > 1.0 ? "text-[#F1B31C]" : (isLightMode ? "text-slate-500" : "text-slate-400")}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m-3-3h6" />
                      </svg>
                      <span>A+ (Zoom In)</span>
                    </div>
                    {textScale > 1.0 && <span className="text-[10px] bg-[#F1B31C]/10 px-1.5 py-0.5 rounded text-[#F1B31C]">{Math.round(textScale * 100)}%</span>}
                  </button>

                  {/* A- */}
                  <button
                    onClick={() => setTextScale(prev => Math.max(0.8, prev - 0.1))}
                    className={`accessibility-btn-tool flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-left text-xs font-semibold transition-all cursor-pointer ${isLightMode
                      ? "hover:bg-slate-100 text-slate-700"
                      : "hover:bg-white/5 text-slate-200"
                      } ${textScale < 1.0 ? "text-[#F1B31C] font-bold" : ""}`}
                  >
                    <div className="flex items-center gap-3">
                      <svg className={`w-4 h-4 ${textScale < 1.0 ? "text-[#F1B31C]" : (isLightMode ? "text-slate-500" : "text-slate-400")}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM7 10h6" />
                      </svg>
                      <span>A- (Zoom Out)</span>
                    </div>
                    {textScale < 1.0 && <span className="text-[10px] bg-[#F1B31C]/10 px-1.5 py-0.5 rounded text-[#F1B31C]">{Math.round(textScale * 100)}%</span>}
                  </button>

                  {/* Grayscale */}
                  <button
                    onClick={() => setGrayscale(prev => !prev)}
                    className={`accessibility-btn-tool flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-left text-xs font-semibold transition-all cursor-pointer ${isLightMode
                      ? "hover:bg-slate-100 text-slate-700"
                      : "hover:bg-white/5 text-slate-200"
                      } ${grayscale ? "text-[#F1B31C] font-bold" : ""}`}
                  >
                    <div className="flex items-center gap-3">
                      <svg className={`w-4 h-4 ${grayscale ? "text-[#F1B31C]" : (isLightMode ? "text-slate-500" : "text-slate-400")}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="4" height="16" fill="currentColor" opacity="0.3" stroke="none" />
                        <rect x="10" y="4" width="4" height="16" fill="currentColor" opacity="0.6" stroke="none" />
                        <rect x="17" y="4" width="4" height="16" fill="currentColor" opacity="1" stroke="none" />
                      </svg>
                      <span>Grayscale</span>
                    </div>
                    {grayscale && <span className="w-2 h-2 rounded-full bg-[#F1B31C]"></span>}
                  </button>

                  {/* High Contrast */}
                  <button
                    onClick={() => setHighContrast(prev => !prev)}
                    className={`accessibility-btn-tool flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-left text-xs font-semibold transition-all cursor-pointer ${isLightMode
                      ? "hover:bg-slate-100 text-slate-700"
                      : "hover:bg-white/5 text-slate-200"
                      } ${highContrast ? "text-[#F1B31C] font-bold" : ""}`}
                  >
                    <div className="flex items-center gap-3">
                      <svg className={`w-4 h-4 ${highContrast ? "text-[#F1B31C]" : (isLightMode ? "text-slate-500" : "text-slate-400")}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 3v18" />
                        <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
                      </svg>
                      <span>High Contrast</span>
                    </div>
                    {highContrast && <span className="w-2 h-2 rounded-full bg-[#F1B31C]"></span>}
                  </button>

                  {/* Negative Contrast */}
                  <button
                    onClick={() => setNegativeContrast(prev => !prev)}
                    className={`accessibility-btn-tool flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-left text-xs font-semibold transition-all cursor-pointer ${isLightMode
                      ? "hover:bg-slate-100 text-slate-700"
                      : "hover:bg-white/5 text-slate-200"
                      } ${negativeContrast ? "text-[#F1B31C] font-bold" : ""}`}
                  >
                    <div className="flex items-center gap-3">
                      <svg className={`w-4 h-4 ${negativeContrast ? "text-[#F1B31C]" : (isLightMode ? "text-slate-500" : "text-slate-400")}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                      <span>Negative Contrast</span>
                    </div>
                    {negativeContrast && <span className="w-2 h-2 rounded-full bg-[#F1B31C]"></span>}
                  </button>

                  {/* Light Background */}
                  <button
                    onClick={() => setLightBackground(prev => !prev)}
                    className={`accessibility-btn-tool flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-left text-xs font-semibold transition-all cursor-pointer ${isLightMode
                      ? "hover:bg-slate-100 text-slate-700"
                      : "hover:bg-white/5 text-slate-200"
                      } ${lightBackground ? "text-[#F1B31C] font-bold" : ""}`}
                  >
                    <div className="flex items-center gap-3">
                      <svg className={`w-4 h-4 ${lightBackground ? "text-[#F1B31C]" : (isLightMode ? "text-slate-500" : "text-slate-400")}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                      <span>Light Background</span>
                    </div>
                    {lightBackground && <span className="w-2 h-2 rounded-full bg-[#F1B31C]"></span>}
                  </button>

                  {/* Links Underline */}
                  <button
                    onClick={() => setLinksUnderline(prev => !prev)}
                    className={`accessibility-btn-tool flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-left text-xs font-semibold transition-all cursor-pointer ${isLightMode
                      ? "hover:bg-slate-100 text-slate-700"
                      : "hover:bg-white/5 text-slate-200"
                      } ${linksUnderline ? "text-[#F1B31C] font-bold" : ""}`}
                  >
                    <div className="flex items-center gap-3">
                      <svg className={`w-4 h-4 ${linksUnderline ? "text-[#F1B31C]" : (isLightMode ? "text-slate-500" : "text-slate-400")}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                      </svg>
                      <span>Links Underline</span>
                    </div>
                    {linksUnderline && <span className="w-2 h-2 rounded-full bg-[#F1B31C]"></span>}
                  </button>

                  {/* Readable Font */}
                  <button
                    onClick={() => setReadableFont(prev => !prev)}
                    className={`accessibility-btn-tool flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-left text-xs font-semibold transition-all cursor-pointer ${isLightMode
                      ? "hover:bg-slate-100 text-slate-700"
                      : "hover:bg-white/5 text-slate-200"
                      } ${readableFont ? "text-[#F1B31C] font-bold" : ""}`}
                  >
                    <div className="flex items-center gap-3">
                      <svg className={`w-4 h-4 ${readableFont ? "text-[#F1B31C]" : (isLightMode ? "text-slate-500" : "text-slate-400")}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="4 7 4 4 20 4 20 7" />
                        <line x1="9" y1="20" x2="15" y2="20" />
                        <line x1="12" y1="4" x2="12" y2="20" />
                      </svg>
                      <span>Readable Font</span>
                    </div>
                    {readableFont && <span className="w-2 h-2 rounded-full bg-[#F1B31C]"></span>}
                  </button>

                  {/* Reset */}
                  <button
                    onClick={handleReset}
                    className="accessibility-btn-tool flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-left text-xs font-semibold transition-all text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white cursor-pointer border-t border-slate-100 dark:border-white/5 mt-1 pt-3"
                  >
                    <div className="flex items-center gap-3">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                        <path d="M3 3v5h5" />
                      </svg>
                      <span>Reset Settings</span>
                    </div>
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
      <a
        href="https://wa.me/917416725999"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_18px_45px_-18px_rgba(37,211,102,0.9)] transition-all duration-300 hover:scale-110 hover:-translate-y-1 cursor-pointer"
        aria-label="WhatsApp chat"
      >
        <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.73-1.464L0 24zm6.59-4.846c1.6.95 3.197 1.45 4.817 1.451 5.399 0 9.794-4.394 9.797-9.793.001-2.613-1.015-5.07-2.863-6.92-1.85-1.85-4.307-2.864-6.924-2.865-5.4 0-9.798 4.395-9.801 9.793-.001 1.73.457 3.42 1.32 4.925l-.995 3.635 3.72-.976zm10.742-5.467c-.29-.145-1.716-.847-1.978-.942-.262-.096-.453-.145-.644.145-.191.29-.739.942-.907 1.133-.168.19-.336.213-.626.069-.29-.145-1.226-.452-2.334-1.442-.862-.77-1.444-1.72-1.613-2.01-.168-.29-.018-.448.127-.592.13-.13.29-.339.435-.508.145-.169.192-.29.29-.483.097-.193.048-.361-.024-.508-.073-.146-.644-1.547-.882-2.118-.232-.559-.467-.483-.64-.492-.167-.008-.36-.01-.552-.01-.193 0-.507.073-.772.362-.265.29-1.013.99-1.013 2.415 0 1.424 1.037 2.802 1.182 2.995.145.193 2.04 3.115 4.94 4.373.69.299 1.23.478 1.65.612.693.22 1.324.19 1.822.115.556-.083 1.716-.701 1.958-1.376.242-.676.242-1.256.17-1.376-.073-.12-.263-.194-.553-.339z" />
        </svg>
      </a>
    </>
  );
}
