"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface NavLinkProps {
  href: string;
  label: string;
  hasDropdown?: boolean;
  dropdownItems?: { label: string; href: string }[];
}

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks: NavLinkProps[] = [
    {
      href: "#products",
      label: "Products",
      hasDropdown: true,
      dropdownItems: [
        { label: "Tata Structura", href: "#products-structura" },
        { label: "Tata Wiron", href: "#products-wiron" },
        { label: "GI Pipes", href: "#products-gi" },
        { label: "GP Pipes", href: "#products-gp" },
        { label: "MS Pipes", href: "#products-ms" },
      ],
    },
    { href: "#about", label: "About Us" },
    {
      href: "#industries",
      label: "Industries",
      hasDropdown: true,
      dropdownItems: [
        { label: "Infrastructure & Commercial", href: "#ind-infra" },
        { label: "Agriculture & Water Systems", href: "#ind-agri" },
        { label: "Automotive & Industrial", href: "#ind-auto" },
        { label: "Energy & Transmission", href: "#ind-energy" },
      ],
    },
    { href: "#network", label: "Dealer Network" },
    { href: "#careers", label: "Careers" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-premium ${
        isScrolled
          ? "bg-brand-navy/90 backdrop-blur-md py-4 border-b border-white/[0.06] shadow-[0_10px_30px_rgba(0,0,0,0.3)]"
          : "bg-transparent py-6 border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3.5 group select-none">
          <div className="relative w-10 h-10 rounded-lg bg-brand-red flex items-center justify-center text-white font-display font-black text-xl tracking-tight shadow-[0_4px_20px_rgba(229,57,53,0.3)] transition-transform duration-500 group-hover:scale-105">
            M
            <div className="absolute inset-0 rounded-lg border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-black text-lg tracking-[0.06em] text-white leading-none">
              MUTYAM <span className="text-brand-red">STEEL</span>
            </span>
            <span className="text-[9px] font-sans font-bold tracking-[0.25em] text-slate-400 mt-1 uppercase leading-none">
              Pvt. Ltd.
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <div
              key={link.label}
              className="relative"
              onMouseEnter={() => link.hasDropdown && setActiveDropdown(link.label)}
              onMouseLeave={() => link.hasDropdown && setActiveDropdown(null)}
            >
              <Link
                href={link.href}
                className="group py-2 flex items-center gap-1.5 font-sans font-medium text-sm tracking-wide text-slate-300 hover:text-white transition-colors duration-300"
              >
                <span>{link.label}</span>
                {link.hasDropdown && (
                  <svg
                    className={`w-3 h-3 text-slate-400 group-hover:text-white transition-transform duration-300 ${
                      activeDropdown === link.label ? "rotate-180" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                )}
                {/* Underline grow animation */}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-brand-red transition-all duration-300 ease-premium group-hover:w-full" />
              </Link>

              {/* Glassmorphic Dropdown */}
              {link.hasDropdown && link.dropdownItems && (
                <div
                  className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 rounded-xl border border-white/10 bg-[#0b1c2e]/95 backdrop-blur-xl p-2 shadow-2xl transition-all duration-300 origin-top ${
                    activeDropdown === link.label
                      ? "opacity-100 scale-100 pointer-events-auto"
                      : "opacity-0 scale-95 pointer-events-none"
                  }`}
                >
                  <div className="absolute inset-x-0 -top-2 h-2 bg-transparent" />
                  {link.dropdownItems.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="block px-4 py-2.5 rounded-lg text-[13px] font-sans font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-all duration-200"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden lg:flex items-center gap-6">
          <Link
            href="#contact"
            className="relative px-6 py-2.5 rounded-lg overflow-hidden border border-brand-red text-white font-display font-bold tracking-wider text-xs uppercase transition-all duration-300 group hover:shadow-[0_0_20px_rgba(229,57,53,0.3)]"
          >
            {/* Hover slide effect */}
            <span className="absolute inset-0 bg-brand-red translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-premium" />
            <span className="relative z-10">Get a Quote</span>
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg border border-white/10 text-white hover:bg-white/5 transition-colors focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 top-[73px] z-40 bg-brand-navy/98 backdrop-blur-xl lg:hidden flex flex-col p-8 border-t border-white/[0.06] transition-all duration-500 ease-premium ${
          isMobileMenuOpen
            ? "opacity-100 translate-x-0 pointer-events-auto"
            : "opacity-0 translate-x-full pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-6 flex-grow overflow-y-auto">
          {navLinks.map((link) => (
            <div key={link.label} className="border-b border-white/[0.04] pb-4">
              <span className="block font-display font-black text-sm tracking-widest text-slate-500 uppercase mb-2">
                {link.label}
              </span>
              {link.hasDropdown && link.dropdownItems ? (
                <div className="flex flex-col gap-2.5 pl-2 mt-1">
                  {link.dropdownItems.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-base font-sans font-medium text-slate-300 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-sans font-semibold text-slate-200 hover:text-white"
                >
                  {link.label}
                </Link>
              )}
            </div>
          ))}
        </div>

        <div className="pt-6">
          <Link
            href="#contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center justify-center w-full py-4 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white font-display font-bold tracking-wider text-sm uppercase transition-colors duration-300"
          >
            Get a Quote
          </Link>
        </div>
      </div>
    </header>
  );
}
