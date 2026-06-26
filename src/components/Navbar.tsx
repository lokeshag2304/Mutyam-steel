"use client";
/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const LINKS = [
  { label: "HOME", href: "#", active: true, dd: false },
  { label: "ABOUT", href: "#about", active: false, dd: false },
  { label: "PRODUCTS", href: "#products", active: false, dd: true },
  { label: "NETWORK", href: "#network", active: false, dd: false },
  { label: "INDUSTRIES", href: "#industries", active: false, dd: true },
  { label: "RESOURCES", href: "#resources", active: false, dd: true },
  { label: "CAREERS", href: "#careers", active: false, dd: false },
  { label: "CONTACT", href: "/contact", active: false, dd: false },
];

const H = 94;
const STRIP_H = 16;
const LOGO_W = 290;
const CURVE_START_X = 220;

const PRODUCTS = [
  {
    id: "gi-pipes",
    img: "/gi-pipes.png",
    title: "Tata GI Pipes",
    desc: "High quality galvanized steel pipes for durable, corrosion-resistant and long-lasting applications.",
    href: "#gi-pipes",
  },
  {
    id: "structura",
    img: "/structura-steel.png",
    title: "Tata Structura Steel",
    desc: "High strength hollow sections built for modern construction, industrial and infrastructure projects.",
    href: "#structura",
  },
];

function ProductsDropdown({
  anchorRef,
  onMouseEnter,
  onMouseLeave
}: {
  anchorRef: React.RefObject<HTMLElement | null>;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  const [rect, setRect] = useState<DOMRect | null>(null);

  useEffect(() => {
    if (anchorRef.current) {
      setRect(anchorRef.current.getBoundingClientRect());
    }
  }, [anchorRef]);

  if (!rect) return null;

  const dropW = 660;
  const left = Math.max(12, Math.min(rect.left + rect.width / 2 - dropW / 2, window.innerWidth - dropW - 12));
  const top = rect.bottom + 12;
  const pointerLeft = rect.left + rect.width / 2 - left;

  return createPortal(
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      style={{ position: "fixed", top, left, width: dropW, zIndex: 99999 }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* Triangle pointer */}
      <div
        style={{
          position: "absolute",
          top: -9,
          left: pointerLeft - 10,
          width: 0,
          height: 0,
          borderLeft: "10px solid transparent",
          borderRight: "10px solid transparent",
          borderBottom: "10px solid #ffffff",
          filter: "drop-shadow(0 -4px 6px rgba(0,0,0,0.08))",
        }}
      />

      {/* Main card */}
      <div
        style={{
          width: dropW,
          height: 380,
          borderRadius: 24,
          background: "#ffffff",
          boxShadow: "0 40px 120px rgba(0,0,0,0.25)",
          display: "flex",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/* Animated Red Top Slider Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ originX: 0 }}
          className="absolute top-0 left-0 right-0 h-[4px] bg-[#D7261E] z-20"
        />
        {/* ── LEFT PANEL ── */}
        <div
          style={{
            width: "35%",
            background: "linear-gradient(145deg, #071529 0%, #0d1f3c 100%)",
            padding: "28px 24px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Subtle steel texture overlay */}
          <div style={{
            position: "absolute", inset: 0,
            background: "repeating-linear-gradient(0deg, rgba(255,255,255,0.01) 0px, rgba(255,255,255,0.01) 1px, transparent 1px, transparent 30px)",
            pointerEvents: "none",
          }} />
          {/* Large bg pipe graphic */}
          <div style={{
            position: "absolute", bottom: -20, right: -40, width: 200, height: 200,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(215,38,30,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <span style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 10, fontWeight: 700, letterSpacing: "0.15em",
              color: "#D7261E", display: "block", marginBottom: 12,
            }}>
              OUR PRODUCTS
            </span>
            <h2 style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 28, fontWeight: 700, lineHeight: 1.15,
              color: "#ffffff", marginBottom: 12,
            }}>
              Built on<br />Tata Quality
            </h2>
            {/* Red accent line */}
            <div style={{ width: 30, height: 2.5, background: "#D7261E", borderRadius: 2, marginBottom: 12 }} />
            <p style={{
              fontSize: 12, color: "rgba(255,255,255,0.60)",
              lineHeight: 1.6, fontFamily: "Inter, sans-serif",
            }}>
              Supplying premium steel solutions across Telangana and Andhra Pradesh through a trusted dealer network.
            </p>
          </div>

          <a
            href="#products"
            style={{
              position: "relative", zIndex: 1,
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "10px 18px", borderRadius: 10,
              border: "1.5px solid rgba(215,38,30,0.7)",
              color: "#ffffff",
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 12, fontWeight: 700, letterSpacing: "0.1em",
              textDecoration: "none", transition: "all 0.2s",
              background: "transparent",
              alignSelf: "flex-start",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.background = "#D7261E";
              (e.currentTarget as HTMLElement).style.borderColor = "#D7261E";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(215,38,30,0.7)";
            }}
          >
            EXPLORE PRODUCTS
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* ── RIGHT PANEL ── */}
        <div style={{
          flex: 1,
          padding: "20px 20px",
          display: "flex",
          flexDirection: "column",
          gap: 14,
          background: "#ffffff",
          justifyContent: "center",
        }}>
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </motion.div>,
    document.body
  );
}

function ProductCard({ product, index }: { product: typeof PRODUCTS[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={product.href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        gap: 18,
        flex: 1,
        border: "1px solid #ECECEC",
        borderRadius: 16,
        padding: "12px 16px",
        textDecoration: "none",
        background: "#ffffff",
        boxShadow: hovered
          ? "0 8px 24px rgba(0,0,0,0.08)"
          : "0 2px 8px rgba(0,0,0,0.03)",
        transform: hovered ? "translateY(-1.5px)" : "translateY(0)",
        transition: "all 0.25s ease",
        overflow: "hidden",
      }}
    >
      {/* Product Image */}
      <div style={{
        width: 160, minWidth: 160, height: 104,
        borderRadius: 10, overflow: "hidden",
        background: "#f5f5f5",
        flexShrink: 0,
      }}>
        <img
          src={product.img}
          alt={product.title}
          style={{
            width: "100%", height: "100%",
            objectFit: "cover",
            transform: hovered ? "scale(1.06)" : "scale(1)",
            transition: "transform 0.4s ease",
          }}
        />
      </div>

      {/* Content */}
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 6 }}>
        {/* Icon badge */}
        <div style={{
          width: 28, height: 28, borderRadius: 8,
          background: "rgba(215,38,30,0.06)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D7261E" strokeWidth={2}>
            <rect x="2" y="6" width="20" height="12" rx="2" />
            <path d="M12 6v12M2 12h20" />
          </svg>
        </div>

        <h3 style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: 18, fontWeight: 700, color: "#0a1628",
          margin: 0, lineHeight: 1.2,
        }}>
          {product.title}
        </h3>

        <p style={{
          fontSize: 11, color: "#6b7280",
          lineHeight: 1.5, margin: 0,
          fontFamily: "Inter, sans-serif", maxWidth: 210,
        }}>
          {product.desc}
        </p>

        <div style={{
          display: "inline-flex", alignItems: "center", gap: 4,
          marginTop: 2,
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: 11, fontWeight: 700, letterSpacing: "0.05em",
          color: "#D7261E",
        }}>
          Explore More
          <svg
            width="12" height="12" viewBox="0 0 24 24" fill="none"
            stroke="#D7261E" strokeWidth={2.5}
            style={{ transform: hovered ? "translateX(3px)" : "translateX(0)", transition: "transform 0.25s ease" }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </a>
  );
}

function ResourcesDropdown({
  anchorRef,
  onMouseEnter,
  onMouseLeave
}: {
  anchorRef: React.RefObject<HTMLElement | null>;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  const [rect, setRect] = useState<DOMRect | null>(null);

  useEffect(() => {
    if (anchorRef.current) {
      setRect(anchorRef.current.getBoundingClientRect());
    }
  }, [anchorRef]);

  if (!rect) return null;

  const dropW = 680;
  const left = Math.max(12, Math.min(rect.left + rect.width / 2 - dropW / 2, window.innerWidth - dropW - 12));
  const top = rect.bottom + 12;
  const pointerLeft = rect.left + rect.width / 2 - left;

  return createPortal(
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      style={{ position: "fixed", top, left, width: dropW, zIndex: 99999 }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* Triangle pointer */}
      <div
        style={{
          position: "absolute",
          top: -9,
          left: pointerLeft - 10,
          width: 0,
          height: 0,
          borderLeft: "10px solid transparent",
          borderRight: "10px solid transparent",
          borderBottom: "10px solid #ffffff",
          filter: "drop-shadow(0 -4px 6px rgba(0,0,0,0.08))",
        }}
      />

      {/* Main card */}
      <div
        style={{
          width: dropW,
          height: 390,
          borderRadius: 24,
          background: "#ffffff",
          boxShadow: "0 40px 120px rgba(0,0,0,0.25)",
          display: "flex",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/* Animated Red Top Slider Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ originX: 0 }}
          className="absolute top-0 left-0 right-0 h-[4px] bg-[#D7261E] z-20"
        />

        {/* ── LEFT PANEL ── */}
        <div
          style={{
            width: "35%",
            background: "linear-gradient(145deg, #071529 0%, #0d1f3c 100%)",
            padding: "28px 24px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Subtle steel texture overlay */}
          <div style={{
            position: "absolute", inset: 0,
            background: "repeating-linear-gradient(0deg, rgba(255,255,255,0.01) 0px, rgba(255,255,255,0.01) 1px, transparent 1px, transparent 30px)",
            pointerEvents: "none",
          }} />
          <div style={{
            position: "absolute", bottom: -20, right: -40, width: 200, height: 200,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(215,38,30,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <span style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 10, fontWeight: 700, letterSpacing: "0.15em",
              color: "#D7261E", display: "block", marginBottom: 12,
            }}>
              RESOURCES
            </span>
            <h2 style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 28, fontWeight: 700, lineHeight: 1.15,
              color: "#ffffff", marginBottom: 12,
            }}>
              Knowledge &<br />Media Hub
            </h2>
            <div style={{ width: 30, height: 2.5, background: "#D7261E", borderRadius: 2, marginBottom: 12 }} />
            <p style={{
              fontSize: 12, color: "rgba(255,255,255,0.60)",
              lineHeight: 1.6, fontFamily: "Inter, sans-serif",
            }}>
              Access our latest media coverage, gallery, updates, and download official product catalogs.
            </p>
          </div>

          <a
            href="#resources"
            style={{
              position: "relative", zIndex: 1,
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "10px 18px", borderRadius: 10,
              border: "1.5px solid rgba(215,38,30,0.7)",
              color: "#ffffff",
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 12, fontWeight: 700, letterSpacing: "0.1em",
              textDecoration: "none", transition: "all 0.2s",
              background: "transparent",
              alignSelf: "flex-start",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.background = "#D7261E";
              (e.currentTarget as HTMLElement).style.borderColor = "#D7261E";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(215,38,30,0.7)";
            }}
          >
            ALL RESOURCES
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* ── RIGHT PANEL ── */}
        <div style={{
          flex: 1,
          padding: "20px 24px",
          display: "flex",
          flexDirection: "column",
          gap: 12,
          background: "#ffffff",
          justifyContent: "center",
        }}>
          {/* Card 1: Media */}
          <ResourceCard
            href="#media"
            title="Media Coverage"
            desc="Stay updated with our latest news coverage, press releases and industry articles."
            image="/steel_mill_towers.png"
          />

          {/* Card 2: Gallery */}
          <ResourceCard
            href="#gallery"
            title="Photo Gallery"
            desc="Explore visual tours of our steel warehouses, loading yards, and structural projects."
            image="/tata_gi_pipes_hero.png"
          />

          {/* Card 3: Brochures */}
          <ResourceCard
            title="Product Brochures"
            desc="Download official brochures and specifications for our steel range."
            image="/gi-pipes.png"
            subLinks={[
              { label: "Tata Structura", href: "#structura-brochures" },
              { label: "Tata Wiron", href: "#wiron-brochures" }
            ]}
          />
        </div>
      </div>
    </motion.div>,
    document.body
  );
}

function ResourceCard({
  href,
  title,
  desc,
  image,
  subLinks
}: {
  href?: string;
  title: string;
  desc: string;
  image: string;
  subLinks?: { label: string; href: string }[];
}) {
  const [hovered, setHovered] = useState(false);
  const CardWrapper = href ? Link : "div";

  return (
    <CardWrapper
      href={href || "#"}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        gap: 16,
        border: "1px solid #ECECEC",
        borderRadius: 16,
        padding: "14px 18px",
        textDecoration: "none",
        background: "#ffffff",
        boxShadow: hovered
          ? "0 8px 24px rgba(0,0,0,0.08)"
          : "0 2px 8px rgba(0,0,0,0.03)",
        transform: hovered ? "translateY(-1.5px)" : "translateY(0)",
        transition: "all 0.25s ease",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      {/* Image Thumbnail */}
      <div style={{
        width: 80,
        height: 60,
        borderRadius: 8,
        overflow: "hidden",
        flexShrink: 0,
        alignSelf: "flex-start",
        border: "1px solid #e2e8f0",
      }}>
        <img
          src={image}
          alt={title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Content */}
      <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1 }} className="text-left">
        <h3 style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: 18, fontWeight: 700, color: "#0a1628",
          margin: 0, lineHeight: 1.2,
        }}>
          {title}
        </h3>

        <p style={{
          fontSize: 11, color: "#6b7280",
          lineHeight: 1.4, margin: 0,
          fontFamily: "Inter, sans-serif",
        }}>
          {desc}
        </p>

        {subLinks && (
          <div className="flex gap-4 mt-2">
            {subLinks.map((link, idx) => (
              <Link
                key={idx}
                href={link.href}
                className="text-[11px] font-bold text-[#D7261E] hover:text-[#b01e18] flex items-center gap-1 transition-colors font-sans"
              >
                <span>↓ {link.label}</span>
              </Link>
            ))}
          </div>
        )}

        {!subLinks && href && (
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 4,
            marginTop: 4,
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: 11, fontWeight: 700, letterSpacing: "0.05em",
            color: "#D7261E",
          }}>
            Explore
            <svg
              width="12" height="12" viewBox="0 0 24 24" fill="none"
              stroke="#D7261E" strokeWidth={2.5}
              style={{ transform: hovered ? "translateX(3px)" : "translateX(0)", transition: "transform 0.25s ease" }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
        )}
      </div>
    </CardWrapper>
  );
}

function MobileAccordionItem({
  label,
  isDark,
  items,
  onClose
}: {
  label: string;
  isDark: boolean;
  items: { label: string; href: string }[];
  onClose: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="flex flex-col border-b border-slate-100 dark:border-white/5">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center justify-between py-3.5 px-3 rounded-xl font-sans font-bold text-base tracking-wide hover:bg-slate-50 dark:hover:bg-white/5 text-left w-full outline-none focus:outline-none"
      >
        <span>{label}</span>
        <svg
          className={`w-4 h-4 opacity-60 transition-transform duration-300 ${expanded ? "rotate-90 text-[#D7261E]" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden pl-5 flex flex-col gap-1 pb-2"
          >
            {items.map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                onClick={onClose}
                className="py-2.5 px-3 rounded-lg font-sans font-semibold text-[13.5px] hover:text-[#D7261E] text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 transition-all text-left"
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  const [showProducts, setShowProducts] = useState(false);
  const productsRef = useRef<HTMLElement | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [showResources, setShowResources] = useState(false);
  const resourcesRef = useRef<HTMLElement | null>(null);
  const closeResourcesTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isDarkRef = useRef(isDark);

  const openProducts = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setShowProducts(true);
  };

  const closeProducts = () => {
    closeTimer.current = setTimeout(() => setShowProducts(false), 120);
  };

  const openResources = () => {
    if (closeResourcesTimer.current) clearTimeout(closeResourcesTimer.current);
    setShowResources(true);
  };

  const closeResources = () => {
    closeResourcesTimer.current = setTimeout(() => setShowResources(false), 120);
  };

  // Sync state with DOM class on mount
  useEffect(() => {
    setIsDark(!document.documentElement.classList.contains("light-mode"));
    setMounted(true);
  }, []);

  // Update ref when isDark changes
  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  // Handle immediate background change when theme toggled
  useEffect(() => {
    if (!ref.current) return;
    const dark = isDark;
    const isScrolled = window.scrollY > 50;
    const isDesktop = window.innerWidth >= 1280;
    if (isScrolled) {
      gsap.to(ref.current, {
        background: isDesktop
          ? (dark
            ? `linear-gradient(to bottom, #000000 ${STRIP_H}px, rgba(4, 12, 22, 0.94) ${STRIP_H}px)`
            : `linear-gradient(to bottom, #ebf4fc ${STRIP_H}px, #ffffff ${STRIP_H}px)`)
          : (dark ? "rgba(4, 12, 22, 0.96)" : "#ffffff"),
        duration: 0.3
      });
    } else {
      gsap.to(ref.current, {
        background: isDesktop
          ? (dark
            ? `linear-gradient(to bottom, #000000 ${STRIP_H}px, rgba(8, 22, 38, 0.8) ${STRIP_H}px)`
            : `linear-gradient(to bottom, #ebf4fc ${STRIP_H}px, #ffffff ${STRIP_H}px)`)
          : (dark ? "rgba(8, 22, 38, 0.8)" : "rgba(255, 255, 255, 0.9)"),
        duration: 0.3
      });
    }
  }, [isDark]);

  useEffect(() => {
    gsap.fromTo(ref.current,
      { y: -120, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power4.out", delay: 0.1 }
    );
    gsap.fromTo(".nav-item-anim",
      { opacity: 0, y: -15 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: "power3.out", delay: 0.7 }
    );
    const handleScroll = () => {
      if (!ref.current) return;
      const dark = isDarkRef.current;
      const isDesktop = window.innerWidth >= 1280;
      if (window.scrollY > 50) {
        gsap.to(ref.current, {
          background: isDesktop
            ? (dark
              ? `linear-gradient(to bottom, #000000 ${STRIP_H}px, rgba(4, 12, 22, 0.94) ${STRIP_H}px)`
              : `linear-gradient(to bottom, #ebf4fc ${STRIP_H}px, #ffffff ${STRIP_H}px)`)
            : (dark ? "rgba(4, 12, 22, 0.96)" : "#ffffff"),
          boxShadow: dark ? "0 20px 40px rgba(0,0,0,0.5)" : "0 20px 40px rgba(0,0,0,0.03)",
          duration: 0.3
        });
      } else {
        gsap.to(ref.current, {
          background: isDesktop
            ? (dark
              ? `linear-gradient(to bottom, #000000 ${STRIP_H}px, rgba(8, 22, 38, 0.8) ${STRIP_H}px)`
              : `linear-gradient(to bottom, #ebf4fc ${STRIP_H}px, #ffffff ${STRIP_H}px)`)
            : (dark ? "rgba(8, 22, 38, 0.8)" : "rgba(255, 255, 255, 0.9)"),
          boxShadow: dark ? "0 10px 30px rgba(0,0,0,0.2)" : "0 10px 30px rgba(0,0,0,0.01)",
          duration: 0.3
        });
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        ref={ref}
        className="fixed top-0 left-0 right-0 z-50 opacity-0 flex items-center transition-all duration-300 h-[70px] xl:h-[94px]"
        style={{
          background: isDark
            ? (mounted && typeof window !== "undefined" && window.innerWidth >= 1280
              ? `linear-gradient(to bottom, #000000 ${STRIP_H}px, rgba(8, 22, 38, 0.8) ${STRIP_H}px)`
              : "rgba(8, 22, 38, 0.8)")
            : (mounted && typeof window !== "undefined" && window.innerWidth >= 1280
              ? `linear-gradient(to bottom, #ebf4fc ${STRIP_H}px, #ffffff ${STRIP_H}px)`
              : "rgba(255, 255, 255, 0.9)"),
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderTop: isDark ? "1.3px solid rgba(255,255,255,0.28)" : "1.3px solid rgba(0,0,0,0.05)",
          borderBottom: isDark ? "2.5px solid rgba(255,255,255,0.28)" : "2.5px solid rgba(0,0,0,0.05)",
          boxShadow: isDark ? "0 10px 30px rgba(0,0,0,0.2)" : "0 10px 30px rgba(0,0,0,0.01)",
        }}
      >
        {/* DESKTOP NAV BAR (hidden on mobile/tablet) */}
        <div className="hidden xl:block relative w-full h-full" style={{ zIndex: 1 }}>

          {/* Zone backgrounds */}
          <div className="absolute inset-y-0 left-0 pointer-events-none" style={{ width: LOGO_W + 50, zIndex: 2, top: STRIP_H }}>
            <svg width="100%" height={H - STRIP_H} fill="none" style={{ overflow: "visible" }}>
              <path d={`M 0 0 L ${LOGO_W} 0 C ${LOGO_W - 35} 0, ${CURVE_START_X + 35} ${H - STRIP_H}, ${CURVE_START_X} ${H - STRIP_H} L 0 ${H - STRIP_H} Z`} fill={isDark ? "#000000" : "#ebf4fc"} />
              <path d={`M ${CURVE_START_X} ${H - STRIP_H} C ${CURVE_START_X + 35} ${H - STRIP_H}, ${LOGO_W - 35} 0, ${LOGO_W} 0`} stroke={isDark ? "rgba(255,255,255,0.28)" : "rgba(0,0,0,0.05)"} strokeWidth="1.3" fill="none" />
            </svg>
          </div>

          <div className="absolute pointer-events-none" style={{ left: LOGO_W, right: 290, top: STRIP_H, height: "1.5px", background: "linear-gradient(to right, rgba(0,90,156,0.1) 0%, #007AFF 20%, #005A9C 50%, #007AFF 80%, rgba(0,90,156,0.1) 100%)", boxShadow: "0 0 6px rgba(0,90,156,0.5)", zIndex: 3 }} />

          <div className="absolute inset-y-0 right-0 pointer-events-none" style={{ width: 290, zIndex: 2, top: STRIP_H }}>
            <svg width="100%" height={H - STRIP_H} fill="none" style={{ overflow: "visible" }}>
              <path d={`M 70 ${H - STRIP_H} C 35 ${H - STRIP_H}, 35 0, 0 0 L 290 0 L 290 ${H - STRIP_H} Z`} fill={isDark ? "#000000" : "#ebf4fc"} />
              <path d={`M 70 ${H - STRIP_H} C 35 ${H - STRIP_H}, 35 0, 0 0`} stroke={isDark ? "rgba(255,255,255,0.28)" : "rgba(0,0,0,0.05)"} strokeWidth="1.3" fill="none" />
            </svg>
          </div>

          {/* Logo */}
          <div className="absolute top-0 bottom-5 flex flex-col items-center justify-center pl-10" style={{ left: "20px", width: LOGO_W - 60, zIndex: 10, paddingTop: "18px" }}>
            <img src="/m2-logo-only.png" alt="Mutyam Steel Logo" className="h-[58px] w-auto object-contain flex-shrink-0" />
            <img src="/logo-text.png" alt="Mutyam Steel Text" className="h-[18px] w-auto object-contain mt-1 select-none" style={{ filter: isDark ? "brightness(0) invert(1)" : "none" }} />
          </div>

          {/* Nav Links */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: 5, paddingTop: STRIP_H }}>
            <nav className="hidden xl:flex items-center justify-center gap-5 pointer-events-auto" style={{ position: "absolute", left: LOGO_W, right: LOGO_W, top: STRIP_H, bottom: 0 }}>
              {LINKS.map((link) => {
                const isProducts = link.label === "PRODUCTS";
                const isResources = link.label === "RESOURCES";
                const isContact = pathname === "/contact";
                const isActive = link.label === "CONTACT" ? isContact : (link.label === "HOME" ? false : link.active && !isContact);

                // Route anchors back to home page if we are on contact page
                let finalHref = link.href;
                if (isContact) {
                  if (link.label === "HOME") {
                    finalHref = "/";
                  } else if (link.label !== "CONTACT") {
                    finalHref = "/" + link.href;
                  }
                }

                return (
                  <div
                    key={link.label}
                    ref={isProducts ? (el) => { productsRef.current = el; } : (isResources ? (el) => { resourcesRef.current = el; } : undefined)}
                    className="relative inline-flex items-center"
                    onMouseEnter={isProducts ? openProducts : (isResources ? openResources : undefined)}
                    onMouseLeave={isProducts ? closeProducts : (isResources ? closeResources : undefined)}
                  >
                    <Link
                      href={finalHref}
                      className="nav-item-anim relative inline-flex items-center justify-center py-2 px-3 transition-colors duration-200"
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 700, fontSize: "15px", letterSpacing: "0.06em",
                        color: isActive ? (isDark ? "#ffffff" : "#005A9C") : (isDark ? "rgba(255,255,255,0.9)" : "rgba(15,23,42,0.9)"),
                      }}
                      onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLElement).style.color = isDark ? "#ffffff" : "#005A9C"; }}
                      onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLElement).style.color = isDark ? "rgba(255,255,255,0.9)" : "rgba(15,23,42,0.9)"; }}
                    >
                      <span>{link.label}</span>
                      {link.dd && (
                        <svg width="8" height="5" viewBox="0 0 8 5" fill="none" className={`ml-1 opacity-60 transition-transform duration-300 ${(isProducts && showProducts) || (isResources && showResources) ? "rotate-180" : ""}`}>
                          <path d="M1 1L4 4L7 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                      {isActive && (
                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2.5px] bg-[#D7261E] rounded-full" style={{ width: "18px", boxShadow: "0 2px 6px rgba(215,38,30,0.5)" }} />
                      )}
                    </Link>
                  </div>
                );
              })}
            </nav>
          </div>

          {/* CTA Right */}
          <div className="absolute right-0 top-0 bottom-0 flex items-center justify-end pr-4 gap-2" style={{ width: LOGO_W, zIndex: 10, paddingTop: STRIP_H }}>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  const nextDark = !isDark;
                  setIsDark(nextDark);
                  if (nextDark) document.documentElement.classList.remove("light-mode");
                  else document.documentElement.classList.add("light-mode");
                }}
                className="nav-item-anim btn-3d-real flex items-center justify-center w-[32px] h-[32px] rounded-full mr-0.5"
                aria-label="Toggle Theme"
              >
                {isDark ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></svg>
                ) : (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
                )}
              </button>
              <Link
                href="mailto:info@mutyamsteel.com"
                className="nav-item-anim btn-3d-real flex items-center justify-center w-[32px] h-[32px] rounded-full"
                aria-label="Mail"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
              </Link>
              <Link
                href="/contact"
                className="nav-item-anim btn-3d-real flex items-center justify-center w-[32px] h-[32px] rounded-full"
                aria-label="Contact Phone"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
              </Link>
              <button
                className="nav-item-anim btn-3d-real flex items-center justify-center w-[32px] h-[32px] rounded-full"
                aria-label="Search"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
              </button>
            </div>

            {/* Language Selector Dropdown */}
            <div className="relative nav-item-anim ml-0.5">
              <button
                onClick={() => setShowLangDropdown(!showLangDropdown)}
                className="btn-3d-real flex items-center justify-between gap-1.5 h-[32px] px-2 rounded-[6px] text-xs font-extrabold uppercase focus:outline-none"
                aria-label="Select Language"
              >
                <span>{language}</span>
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  style={{
                    transform: showLangDropdown ? "rotate(180deg)" : "rotate(0)",
                    transition: "transform 0.2s ease"
                  }}
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              {showLangDropdown && (
                <>
                  <div
                    className="fixed inset-0 z-40 cursor-default"
                    onClick={() => setShowLangDropdown(false)}
                  />
                  <div
                    className={`absolute right-0 mt-2 w-[110px] rounded-[6px] border py-1 shadow-xl z-50 text-left ${
                      isDark
                        ? "border-white/15 bg-[#080e1a] text-white"
                        : "border-slate-200 bg-white text-slate-800"
                    }`}
                    style={{
                      boxShadow: "0 10px 30px rgba(0,0,0,0.25)"
                    }}
                  >
                    {(["Eng", "Hindi", "Telugu", "Tamil"] as const).map((lang) => (
                      <button
                        key={lang}
                        onClick={() => {
                          setLanguage(lang);
                          setShowLangDropdown(false);
                        }}
                        className={`w-full text-left px-3.5 py-2 text-xs font-bold cursor-pointer transition-colors ${
                          language === lang
                            ? "text-[#D7261E] bg-[#D7261E]/5 font-extrabold"
                            : isDark
                            ? "hover:bg-white/5 text-slate-300 hover:text-white"
                            : "hover:bg-slate-50 text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* MOBILE NAV BAR (flex layout hidden on desktop) */}
        <div className="flex xl:hidden w-full h-full items-center justify-between px-2.5 sm:px-6 relative z-10">
          <Link href="/" className="flex items-center gap-1.5 sm:gap-2">
            <img src="/m2-logo-only.png" alt="Mutyam Steel Logo" className="h-[42px] w-auto object-contain flex-shrink-0" />
            <img src="/logo-text.png" alt="Mutyam Steel Text" className="h-[14px] w-auto object-contain select-none hidden min-[360px]:block" style={{ filter: isDark ? "brightness(0) invert(1)" : "none" }} />
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Theme Toggle */}
            <button
              onClick={() => {
                const nextDark = !isDark;
                setIsDark(nextDark);
                if (nextDark) document.documentElement.classList.remove("light-mode");
                else document.documentElement.classList.add("light-mode");
              }}
              className={`flex items-center justify-center w-[34px] h-[34px] rounded-full border transition-colors ${
                isDark
                  ? "border-white/10 bg-white/5 text-white hover:bg-white/10"
                  : "border-black/10 bg-black/5 text-slate-800 hover:bg-black/10"
              }`}
              aria-label="Toggle Theme"
            >
              {isDark ? (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
              )}
            </button>

            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setShowLangDropdown(!showLangDropdown)}
                className={`flex items-center justify-between gap-1.5 h-[34px] px-2.5 rounded-lg border text-xs font-black uppercase focus:outline-none transition-colors ${
                  isDark
                    ? "border-white/10 bg-white/5 text-white hover:bg-white/10"
                    : "border-black/10 bg-black/5 text-slate-800 hover:bg-black/10"
                }`}
                aria-label="Select Language"
              >
                <span>{language}</span>
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  style={{
                    transform: showLangDropdown ? "rotate(180deg)" : "rotate(0)",
                    transition: "transform 0.2s ease"
                  }}
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              {showLangDropdown && (
                <>
                  <div
                    className="fixed inset-0 z-40 cursor-default"
                    onClick={() => setShowLangDropdown(false)}
                  />
                  <div
                    className={`absolute right-0 mt-2 w-[110px] rounded-lg border py-1 shadow-xl z-50 text-left ${
                      isDark
                        ? "border-white/15 bg-[#080e1a] text-white"
                        : "border-slate-200 bg-white text-slate-800"
                    }`}
                    style={{
                      boxShadow: "0 10px 30px rgba(0,0,0,0.25)"
                    }}
                  >
                    {(["Eng", "Hindi", "Telugu", "Tamil"] as const).map((lang) => (
                      <button
                        key={lang}
                        onClick={() => {
                          setLanguage(lang);
                          setShowLangDropdown(false);
                        }}
                        className={`w-full text-left px-3.5 py-2 text-xs font-bold cursor-pointer transition-colors ${
                          language === lang
                            ? "text-[#D7261E] bg-[#D7261E]/5 font-extrabold"
                            : isDark
                            ? "hover:bg-white/5 text-slate-300 hover:text-white"
                            : "hover:bg-slate-50 text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`flex items-center justify-center w-[34px] h-[34px] rounded-full border transition-colors ${
                isDark
                  ? "border-white/10 bg-white/5 text-white hover:bg-white/10"
                  : "border-black/10 bg-black/5 text-slate-800 hover:bg-black/10"
              }`}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Products Dropdown Portal (Desktop) */}
      <AnimatePresence>
        {showProducts && (
          <ProductsDropdown
            anchorRef={productsRef}
            onMouseEnter={openProducts}
            onMouseLeave={closeProducts}
          />
        )}
      </AnimatePresence>

      {/* Resources Dropdown Portal (Desktop) */}
      <AnimatePresence>
        {showResources && (
          <ResourcesDropdown
            anchorRef={resourcesRef}
            onMouseEnter={openResources}
            onMouseLeave={closeResources}
          />
        )}
      </AnimatePresence>

      {/* Mobile Drawer Menu (AnimatePresence) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 xl:hidden flex justify-end"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Drawer Body */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className={`relative w-[85%] max-w-[380px] h-full shadow-2xl flex flex-col pt-[85px] pb-6 px-6 z-10 transition-colors duration-300 ${
                isDark ? "bg-[#050b14] text-white border-l border-white/10" : "bg-white text-slate-900 border-l border-slate-200"
              }`}
            >
              {/* Menu Links List */}
              <div className="flex-grow overflow-y-auto flex flex-col gap-1 pr-1 custom-scrollbar">
                {LINKS.map((link) => {
                  const isProducts = link.label === "PRODUCTS";
                  const isResources = link.label === "RESOURCES";
                  const isContact = pathname === "/contact";
                  const isActive = link.label === "CONTACT" ? isContact : (link.label === "HOME" ? false : link.active && !isContact);

                  // Route anchors back to home page if on contact page
                  let finalHref = link.href;
                  if (isContact) {
                    if (link.label === "HOME") finalHref = "/";
                    else if (link.label !== "CONTACT") finalHref = "/" + link.href;
                  }

                  if (isProducts) {
                    return (
                      <MobileAccordionItem
                        key={link.label}
                        label="PRODUCTS"
                        isDark={isDark}
                        items={PRODUCTS.map(p => ({ label: p.title, href: isContact ? "/" + p.href : p.href }))}
                        onClose={() => setMobileMenuOpen(false)}
                      />
                    );
                  }

                  if (isResources) {
                    return (
                      <MobileAccordionItem
                        key={link.label}
                        label="RESOURCES"
                        isDark={isDark}
                        items={[
                          { label: "Media Coverage", href: isContact ? "/#media" : "#media" },
                          { label: "Photo Gallery", href: isContact ? "/#gallery" : "#gallery" },
                          { label: "Tata Structura Brochure", href: "#structura-brochures" },
                          { label: "Tata Wiron Brochure", href: "#wiron-brochures" }
                        ]}
                        onClose={() => setMobileMenuOpen(false)}
                      />
                    );
                  }

                  return (
                    <Link
                      key={link.label}
                      href={finalHref}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between py-3.5 px-3 rounded-xl font-sans font-bold text-base tracking-wide border-b transition-colors duration-200 ${
                        isActive
                          ? "text-[#D7261E] border-slate-100 dark:border-white/5 bg-[#D7261E]/5"
                          : "text-current border-slate-100 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-white/5"
                      }`}
                    >
                      <span>{link.label}</span>
                      <svg className="w-4.5 h-4.5 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  );
                })}
              </div>

              {/* Drawer Footer Details */}
              <div className="mt-auto pt-6 border-t border-slate-100 dark:border-white/5 flex flex-col gap-4 text-left font-sans select-none">
                <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                  <svg className="w-5 h-5 text-[#D7261E] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:+917416725999" className="text-sm font-bold hover:text-[#D7261E] transition-colors">+91 74167 25999</a>
                </div>
                <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                  <svg className="w-5 h-5 text-[#D7261E] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2-2v10a2 2 0 002 2z" />
                  </svg>
                  <a href="mailto:sales@mutyamsteel.com" className="text-sm font-bold hover:text-[#D7261E] transition-colors">sales@mutyamsteel.com</a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
