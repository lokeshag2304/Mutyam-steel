"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Dealer {
  id: string;
  name: string;
  address: string;
  phone: string;
  state: "Telangana" | "Andhra Pradesh";
  district: string;
  lat: number;
  lon: number;
}

const dealerData: Dealer[] = [
  {
    id: "tg-hyd-1",
    name: "Mutyam Steel Depot",
    address: "Plot No. 2, Sagar \"X\" Road, L.B. Nagar, Hyderabad, Telangana - 500074",
    phone: "+91 74167 25999",
    state: "Telangana",
    district: "Hyderabad",
    lat: 17.3458,
    lon: 78.5522
  },
  {
    id: "tg-hyd-2",
    name: "Sri Srinivasa Iron & Steel Traders",
    address: "Sy No. 12, Suchitra Junction, Quthbullapur, Hyderabad, Telangana - 500067",
    phone: "+91 74167 25111",
    state: "Telangana",
    district: "Hyderabad",
    lat: 17.4988,
    lon: 78.4722
  },
  {
    id: "tg-wgl-1",
    name: "Warangal Steel Hub",
    address: "H.No. 4-12-88, Hunter Road, Hanamkonda, Warangal, Telangana - 506001",
    phone: "+91 74167 25222",
    state: "Telangana",
    district: "Warangal",
    lat: 17.9689,
    lon: 79.5941
  },
  {
    id: "tg-krm-1",
    name: "Karimnagar Steel Corporation",
    address: "Collectorate Road, Mukarampura, Karimnagar, Telangana - 505001",
    phone: "+91 74167 25333",
    state: "Telangana",
    district: "Karimnagar",
    lat: 18.4386,
    lon: 79.1288
  },
  {
    id: "tg-nzb-1",
    name: "Nizamabad Iron & Steel Syndicate",
    address: "Armoor Road, Nizamabad, Telangana - 503001",
    phone: "+91 74167 25444",
    state: "Telangana",
    district: "Nizamabad",
    lat: 18.6722,
    lon: 78.0988
  },
  {
    id: "tg-kmm-1",
    name: "Khammam Steel Agency",
    address: "Wyra Road, Khammam, Telangana - 507001",
    phone: "+91 74167 25555",
    state: "Telangana",
    district: "Khammam",
    lat: 17.2472,
    lon: 80.1512
  },
  {
    id: "tg-nlg-1",
    name: "Nalgonda Steel Dealers",
    address: "Devarakonda Road, Nalgonda, Telangana - 508001",
    phone: "+91 74167 25666",
    state: "Telangana",
    district: "Nalgonda",
    lat: 17.0500,
    lon: 79.2700
  },
  {
    id: "ap-vjw-1",
    name: "Vijayawada Steel Corporation",
    address: "Eluru Road, Benz Circle, Vijayawada, Andhra Pradesh - 520010",
    phone: "+91 74167 25777",
    state: "Andhra Pradesh",
    district: "Krishna",
    lat: 16.5062,
    lon: 80.6480
  },
  {
    id: "ap-vsk-1",
    name: "Vizag Steel & Alloys",
    address: "Gajuwaka Junction, Visakhapatnam, Andhra Pradesh - 530026",
    phone: "+91 74167 25888",
    state: "Andhra Pradesh",
    district: "Visakhapatnam",
    lat: 17.6868,
    lon: 83.2185
  },
  {
    id: "ap-gnt-1",
    name: "Guntur Steel Agencies",
    address: "Amaravathi Road, Guntur, Andhra Pradesh - 522002",
    phone: "+91 74167 25001",
    state: "Andhra Pradesh",
    district: "Guntur",
    lat: 16.3067,
    lon: 80.4363
  },
  {
    id: "ap-nlr-1",
    name: "Nellore Iron & Steel Traders",
    address: "Trunk Road, Nellore, Andhra Pradesh - 524001",
    phone: "+91 74167 25002",
    state: "Andhra Pradesh",
    district: "Nellore",
    lat: 14.4426,
    lon: 79.9865
  },
  {
    id: "ap-tpt-1",
    name: "Tirupati Steel Depot",
    address: "Renigunta Road, Tirupati, Andhra Pradesh - 517501",
    phone: "+91 74167 25003",
    state: "Andhra Pradesh",
    district: "Chittoor",
    lat: 13.6288,
    lon: 79.4192
  },
  {
    id: "ap-knl-1",
    name: "Kurnool Steel Emporium",
    address: "Bellary Road, Kurnool, Andhra Pradesh - 518001",
    phone: "+91 74167 25004",
    state: "Andhra Pradesh",
    district: "Kurnool",
    lat: 15.8281,
    lon: 78.0373
  },
  {
    id: "ap-rjy-1",
    name: "Rajahmundry Steel Traders",
    address: "Main Road, Rajahmundry, East Godavari, Andhra Pradesh - 533101",
    phone: "+91 74167 25005",
    state: "Andhra Pradesh",
    district: "East Godavari",
    lat: 17.0005,
    lon: 81.7963
  }
];

const districtsByState = {
  "All": ["All Districts"],
  "Telangana": ["All Districts", "Hyderabad", "Karimnagar", "Warangal", "Khammam", "Nizamabad", "Nalgonda"],
  "Andhra Pradesh": ["All Districts", "Krishna", "Visakhapatnam", "Guntur", "Nellore", "Chittoor", "Kurnool", "East Godavari"]
};

const minLon = 76.5;
const maxLon = 85.0;
const minLat = 13.0;
const maxLat = 20.0;
const mapWidth = 500;
const mapHeight = 410;

const project = (lon: number, lat: number) => {
  const x = ((lon - minLon) / (maxLon - minLon)) * mapWidth;
  const y = mapHeight - ((lat - minLat) / (maxLat - minLat)) * mapHeight;
  return [x, y];
};

const getPathData = (geometry: any) => {
  if (!geometry) return "";
  let d = "";
  if (geometry.type === "Polygon") {
    geometry.coordinates.forEach((ring: any) => {
      const points = ring.map((pt: any) => project(pt[0], pt[1]));
      d += ` M ${points.map((p: any) => p.join(",")).join(" L ")} Z`;
    });
  } else if (geometry.type === "MultiPolygon") {
    geometry.coordinates.forEach((poly: any) => {
      poly.forEach((ring: any) => {
        const points = ring.map((pt: any) => project(pt[0], pt[1]));
        d += ` M ${points.map((p: any) => p.join(",")).join(" L ")} Z`;
      });
    });
  }
  return d;
};

const bgNodes = [
  { x: 5, y: 15 }, { x: 18, y: 8 }, { x: 35, y: 12 }, { x: 50, y: 25 },
  { x: 65, y: 10 }, { x: 82, y: 18 }, { x: 95, y: 8 }, { x: 12, y: 45 },
  { x: 28, y: 35 }, { x: 45, y: 55 }, { x: 60, y: 40 }, { x: 78, y: 50 },
  { x: 90, y: 42 }, { x: 8, y: 85 }, { x: 22, y: 75 }, { x: 38, y: 80 },
  { x: 55, y: 70 }, { x: 72, y: 85 }, { x: 88, y: 78 }, { x: 98, y: 90 }
];

export default function Network() {
  const [isLightMode, setIsLightMode] = useState(false);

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

  const [stateDropdownOpen, setStateDropdownOpen] = useState(false);
  const [districtDropdownOpen, setDistrictDropdownOpen] = useState(false);
  const stateRef = useRef<HTMLDivElement>(null);
  const districtRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (stateRef.current && !stateRef.current.contains(event.target as Node)) {
        setStateDropdownOpen(false);
      }
      if (districtRef.current && !districtRef.current.contains(event.target as Node)) {
        setDistrictDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const [telanganaGeo, setTelanganaGeo] = useState<any>(null);
  const [andhraGeo, setAndhraGeo] = useState<any>(null);
  const [selectedState, setSelectedState] = useState<"All" | "Telangana" | "Andhra Pradesh">("All");
  const [selectedDistrict, setSelectedDistrict] = useState<string>("All Districts");
  const [filteredDealers, setFilteredDealers] = useState<Dealer[]>(dealerData);
  const [activeDealer, setActiveDealer] = useState<Dealer | null>(dealerData[0]);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });

  useEffect(() => {
    Promise.all([
      fetch("/telangana.geojson").then((res) => res.json()),
      fetch("/andhra.geojson").then((res) => res.json())
    ])
      .then(([tgData, apData]) => {
        setTelanganaGeo(tgData);
        setAndhraGeo(apData);
      })
      .catch((err) => console.error("Error loading GeoJSON paths:", err));
  }, []);

  const handleStateChange = (state: string) => {
    const nextState = state as "All" | "Telangana" | "Andhra Pradesh";
    setSelectedState(nextState);
    setSelectedDistrict("All Districts");
  };

  const handleSearch = () => {
    let result = dealerData;
    if (selectedState !== "All") result = result.filter((d) => d.state === selectedState);
    if (selectedDistrict !== "All Districts") result = result.filter((d) => d.district === selectedDistrict);
    setFilteredDealers(result);
    if (result.length > 0) {
      const dealer = result[0];
      setActiveDealer(dealer);
      focusOnCoordinate(dealer.lon, dealer.lat);
    } else {
      setActiveDealer(null);
      resetView();
    }
  };

  const focusOnCoordinate = (lon: number, lat: number) => {
    const [x, y] = project(lon, lat);
    const scale = 2.0;
    setZoom(scale);
    setPan({ x: mapWidth / 2 - x * scale, y: mapHeight / 2 - y * scale });
  };

  const resetView = () => { setZoom(1); setPan({ x: 0, y: 0 }); };

  const handleZoom = (direction: "in" | "out") => {
    setZoom((prev) => {
      const nextZoom = direction === "in" ? Math.min(prev + 0.4, 4) : Math.max(prev - 0.4, 0.8);
      setPan((prevPan) => ({
        x: mapWidth / 2 - (mapWidth / 2 - prevPan.x) * (nextZoom / prev),
        y: mapHeight / 2 - (mapHeight / 2 - prevPan.y) * (nextZoom / prev)
      }));
      return nextZoom;
    });
  };

  const handleSelectDealer = (dealer: Dealer) => {
    setActiveDealer(dealer);
    focusOnCoordinate(dealer.lon, dealer.lat);
  };

  const connections: [number, number, number, number, string][] = [];
  const renderedConnections = new Set<string>();
  for (let i = 0; i < filteredDealers.length; i++) {
    for (let j = i + 1; j < filteredDealers.length; j++) {
      const d1 = filteredDealers[i];
      const d2 = filteredDealers[j];
      const [x1, y1] = project(d1.lon, d1.lat);
      const [x2, y2] = project(d2.lon, d2.lat);
      const dist = Math.sqrt(Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2));
      if (dist < 65) {
        const key = `${d1.id}-${d2.id}`;
        if (!renderedConnections.has(key)) {
          connections.push([x1, y1, x2, y2, key]);
          renderedConnections.add(key);
        }
      }
    }
  }

  const telanganaCenter = project(79.0, 17.8);
  const andhraCenter = project(79.8, 15.8);

  return (
    <section 
      id="dealers" 
      className={`relative py-12 lg:py-16 select-none overflow-hidden transition-colors duration-500
        ${isLightMode ? "bg-[#F4F4F2]" : "bg-[#07111D]"}`}
      style={!isLightMode ? { 
        backgroundImage: "radial-gradient(circle at 50% 50%, #0e1d2f 0%, #07111D 100%)" 
      } : undefined}
    >
      <div 
        className={`absolute inset-0 z-0 pointer-events-none transition-opacity duration-500
          ${isLightMode ? "opacity-[0.35]" : "opacity-[0.06]"}`}
        style={{ 
          backgroundImage: isLightMode 
            ? "radial-gradient(#d1d5db 1.5px, transparent 1.5px)" 
            : "radial-gradient(#ffffff 1px, transparent 1px)", 
          backgroundSize: isLightMode ? "28px 28px" : "32px 32px" 
        }}
      />
      <svg className={`absolute inset-0 w-full h-full pointer-events-none z-0 transition-opacity duration-500
        ${isLightMode ? "opacity-[0.08]" : "opacity-[0.05]"}`} xmlns="http://www.w3.org/2000/svg">
        {bgNodes.map((n1, i) => bgNodes.slice(i + 1).map((n2, j) => {
            const dist = Math.sqrt(Math.pow(n1.x - n2.x, 2) + Math.pow(n1.y - n2.y, 2));
            return dist < 28 ? <line key={`bg-line-${i}-${j}`} x1={`${n1.x}%`} y1={`${n1.y}%`} x2={`${n2.x}%`} y2={`${n2.y}%`} stroke={isLightMode ? "#005a9c" : "#00f0ff"} strokeWidth={0.5} /> : null;
        }))}
        {bgNodes.map((node, i) => <circle key={`bg-node-${i}`} cx={`${node.x}%`} cy={`${node.y}%`} r={1.5} fill={isLightMode ? "#005a9c" : "#00f0ff"} />)}
      </svg>
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col justify-start text-left">
            <div className="flex flex-col items-start mb-6">
              <h2 className={`font-sans font-black text-[32px] sm:text-[38px] md:text-[44px] tracking-tight uppercase leading-[1.05] transition-colors duration-500 ${isLightMode ? "text-[#08111C]" : "text-white"}`}>Network That Reaches<br /><span className={isLightMode ? "text-[#08111C]" : "text-white"}>Everywhere</span></h2>
              <p className={`font-sans font-bold text-[13.5px] sm:text-[14px] leading-relaxed mt-3.5 transition-colors duration-500 max-w-md ${isLightMode ? "text-[#374151]" : "text-slate-400"}`}>A strong distribution network spanning across Telangana & Andhra Pradesh to serve you better, faster, and stronger.</p>
            </div>
            <div className={`relative z-30 p-4 rounded-xl border shadow-2xl backdrop-blur-md transition-all duration-300 mb-6 ${isLightMode ? "bg-white/80 border-black/[0.05]" : "bg-[#051120]/80 border-white/[0.08]"}`}>
              <div className="grid grid-cols-1 sm:grid-cols-10 gap-3.5 items-end">
                <div className="flex flex-col text-left sm:col-span-3">
                  <label className={`font-sans font-extrabold text-[11px] tracking-widest uppercase mb-1.5 transition-colors duration-500 ${isLightMode ? "text-[#4B5563]" : "text-slate-400"}`}>Select State</label>
                  <div className="relative" ref={stateRef}>
                    <button
                      onClick={() => {
                        setStateDropdownOpen(!stateDropdownOpen);
                        setDistrictDropdownOpen(false);
                      }}
                      className={`w-full h-[40px] font-sans text-[12px] pl-2.5 pr-7 rounded-lg border outline-none font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer flex items-center justify-between text-left ${isLightMode ? "bg-white border-black/[0.08] text-[#08111C] hover:border-black/[0.15]" : "bg-[#07111D]/80 border-white/[0.08] text-white hover:border-white/[0.15]"}`}
                    >
                      <span className="truncate whitespace-nowrap">{selectedState === "All" ? "All States" : selectedState}</span>
                      <motion.div
                        animate={{ rotate: stateDropdownOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className={isLightMode ? "text-slate-500" : "text-slate-400"}
                      >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </motion.div>
                    </button>
                    <AnimatePresence>
                      {stateDropdownOpen && (
                        <motion.ul
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.15, ease: "easeOut" }}
                          className={`absolute left-0 right-0 mt-1.5 max-h-[220px] overflow-y-auto rounded-lg border shadow-2xl z-50 py-1 backdrop-blur-md transition-all duration-200 ${isLightMode ? "bg-white/95 border-black/[0.06] text-[#08111C]" : "bg-[#07111D]/95 border-white/[0.08] text-white"}`}
                        >
                          {[
                            { label: "All States", value: "All" },
                            { label: "Telangana", value: "Telangana" },
                            { label: "Andhra Pradesh", value: "Andhra Pradesh" }
                          ].map((opt) => (
                            <li
                              key={opt.value}
                              onClick={() => {
                                handleStateChange(opt.value);
                                setStateDropdownOpen(false);
                              }}
                              className={`px-3.5 py-2 font-sans text-[12px] font-bold uppercase tracking-wider cursor-pointer transition-all duration-200 flex items-center justify-between ${selectedState === opt.value ? (isLightMode ? "bg-[#E53935]/10 text-[#E53935]" : "bg-[#FF3B30]/10 text-[#FF3B30]") : (isLightMode ? "hover:bg-black/[0.04]" : "hover:bg-white/[0.04]")}`}
                            >
                              <span>{opt.label}</span>
                              {selectedState === opt.value && (
                                <span className={`w-1.5 h-1.5 rounded-full ${isLightMode ? "bg-[#E53935]" : "bg-[#FF3B30]"}`} />
                              )}
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
                <div className="flex flex-col text-left sm:col-span-4">
                  <label className={`font-sans font-extrabold text-[11px] tracking-widest uppercase mb-1.5 transition-colors duration-500 ${isLightMode ? "text-[#4B5563]" : "text-slate-400"}`}>Select District</label>
                  <div className="relative" ref={districtRef}>
                    <button
                      onClick={() => {
                        setDistrictDropdownOpen(!districtDropdownOpen);
                        setStateDropdownOpen(false);
                      }}
                      className={`w-full h-[40px] font-sans text-[12px] pl-2.5 pr-7 rounded-lg border outline-none font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer flex items-center justify-between text-left ${isLightMode ? "bg-white border-black/[0.08] text-[#08111C] hover:border-black/[0.15]" : "bg-[#07111D]/80 border-white/[0.08] text-white hover:border-white/[0.15]"}`}
                    >
                      <span className="truncate whitespace-nowrap">{selectedDistrict}</span>
                      <motion.div
                        animate={{ rotate: districtDropdownOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className={isLightMode ? "text-slate-500" : "text-slate-400"}
                      >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </motion.div>
                    </button>
                    <AnimatePresence>
                      {districtDropdownOpen && (
                        <motion.ul
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.15, ease: "easeOut" }}
                          className={`absolute left-0 right-0 mt-1.5 max-h-[220px] overflow-y-auto rounded-lg border shadow-2xl z-50 py-1 backdrop-blur-md transition-all duration-200 ${isLightMode ? "bg-white/95 border-black/[0.06] text-[#08111C]" : "bg-[#07111D]/95 border-white/[0.08] text-white"}`}
                        >
                          {districtsByState[selectedState].map((dist) => (
                            <li
                              key={dist}
                              onClick={() => {
                                setSelectedDistrict(dist);
                                setDistrictDropdownOpen(false);
                              }}
                              className={`px-3.5 py-2 font-sans text-[12px] font-bold uppercase tracking-wider cursor-pointer transition-all duration-200 flex items-center justify-between ${selectedDistrict === dist ? (isLightMode ? "bg-[#E53935]/10 text-[#E53935]" : "bg-[#FF3B30]/10 text-[#FF3B30]") : (isLightMode ? "hover:bg-black/[0.04]" : "hover:bg-white/[0.04]")}`}
                            >
                              <span>{dist}</span>
                              {selectedDistrict === dist && (
                                <span className={`w-1.5 h-1.5 rounded-full ${isLightMode ? "bg-[#E53935]" : "bg-[#FF3B30]"}`} />
                              )}
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
                <div className="sm:col-span-3">
                  <button
                    onClick={handleSearch}
                    className="w-full bg-[#E53935] text-white rounded-lg font-sans font-black text-[12px] uppercase tracking-widest shadow-md transition-all duration-300 hover:bg-[#d32f2f] hover:shadow-lg hover:shadow-[#E53935]/20 cursor-pointer flex items-center justify-center gap-1.5 h-[40px]"
                  >
                    <span>Search Dealer</span>
                  </button>
                </div>
              </div>
            </div>
            <div className={`p-4 rounded-xl border shadow-lg backdrop-blur-md transition-all duration-300 flex flex-col text-left ${isLightMode ? "bg-white/80 border-black/[0.05]" : "bg-[#051120]/80 border-white/[0.08]"}`}>
              <div className="flex justify-between items-center mb-3">
                <h3 className={`font-sans font-black text-[11px] tracking-widest uppercase transition-colors duration-500 ${isLightMode ? "text-[#4B5563]" : "text-slate-400"}`}>
                  Dealers in {selectedDistrict !== "All Districts" ? selectedDistrict : selectedState !== "All" ? selectedState : "All Areas"} ({filteredDealers.length})
                </h3>
              </div>
              {filteredDealers.length > 0 ? (
                <div className="flex flex-col gap-2 max-h-[175px] overflow-y-auto pr-1.5 custom-scrollbar">
                  {filteredDealers.map((dealer) => {
                    const isActive = activeDealer?.id === dealer.id;
                    return (
                      <button
                        key={dealer.id}
                        onClick={() => handleSelectDealer(dealer)}
                        className={`w-full p-2.5 rounded-lg border text-left transition-all duration-200 cursor-pointer flex items-center justify-between ${
                          isActive
                            ? (isLightMode ? "bg-[#E53935]/5 border-[#E53935]/35 text-[#08111C]" : "bg-[#FF3B30]/5 border-[#FF3B30]/35 text-white")
                            : (isLightMode ? "bg-white/50 border-black/[0.04] text-slate-700 hover:bg-white" : "bg-[#07111D]/40 border-white/[0.04] text-slate-300 hover:bg-[#07111D]/80")
                        }`}
                      >
                        <div className="flex flex-col min-w-0 pr-2">
                          <span className={`font-sans font-bold text-[11.5px] truncate uppercase tracking-wide ${isActive ? "text-[#E53935]" : ""}`}>{dealer.name}</span>
                          <span className="font-sans font-medium text-[9.5px] opacity-75 truncate mt-0.5">{dealer.address}</span>
                        </div>
                        <svg className={`w-3.5 h-3.5 flex-shrink-0 transition-transform duration-300 ${isActive ? "transform translate-x-0.5" : "opacity-40"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className={`py-6 text-center font-sans text-xs font-bold ${isLightMode ? "text-slate-400" : "text-slate-500"}`}>
                  No dealers found in this area.
                </div>
              )}
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col justify-start w-full relative">
            <div className={`relative w-full h-[360px] sm:h-[420px] lg:h-[460px] xl:h-[480px] rounded-2xl flex items-center justify-center overflow-hidden bg-transparent transition-all duration-500 border ${isLightMode ? "border-black/[0.04]" : "border-white/[0.04]"}`}>
              {/* Floating counters inside map box top-left */}
              <div className="absolute top-3 left-3 sm:top-6 sm:left-6 flex gap-2 sm:gap-3.5 z-20">
                <div className={`py-1.5 px-2.5 sm:py-2 sm:px-3.5 rounded-xl border flex flex-col items-center justify-center backdrop-blur-md shadow-sm transition-all duration-300 ${isLightMode ? "bg-white/90 border-black/[0.06] hover:bg-white" : "bg-[#030c16]/85 border-white/10 hover:bg-[#030c16]"}`}>
                  <span className={`font-sans font-black text-[14px] sm:text-[22px] tracking-tight leading-none transition-colors duration-500 ${isLightMode ? "text-[#08111C]" : "text-white"}`}>50+</span>
                  <span className={`font-sans font-extrabold text-[7.5px] sm:text-[8px] uppercase tracking-widest mt-1 transition-colors duration-500 ${isLightMode ? "text-[#4B5563]" : "text-slate-400"}`}>Dealers</span>
                </div>
                <div className={`py-1.5 px-2.5 sm:py-2 sm:px-3.5 rounded-xl border flex flex-col items-center justify-center backdrop-blur-md shadow-sm transition-all duration-300 ${isLightMode ? "bg-white/90 border-black/[0.06] hover:bg-white" : "bg-[#030c16]/85 border-white/10 hover:bg-[#030c16]"}`}>
                  <span className={`font-sans font-black text-[14px] sm:text-[22px] tracking-tight leading-none transition-colors duration-500 ${isLightMode ? "text-[#08111C]" : "text-white"}`}>100+</span>
                  <span className={`font-sans font-extrabold text-[7.5px] sm:text-[8px] uppercase tracking-widest mt-1 transition-colors duration-500 ${isLightMode ? "text-[#4B5563]" : "text-slate-400"}`}>Locations</span>
                </div>
              </div>
              {/* Floating badge inside map box top-right */}
              <div className="absolute top-3 right-3 sm:top-6 sm:right-6 z-20">
                <div className={`py-1.5 px-2 sm:py-2 sm:px-3.5 rounded-xl border flex items-center gap-1.5 sm:gap-2 backdrop-blur-md shadow-sm transition-all duration-300 ${isLightMode ? "bg-white/90 border-black/[0.06]" : "bg-[#030c16]/85 border-white/10"}`}>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E53935] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E53935]"></span>
                  </span>
                  <span className="font-sans font-black text-[9.5px] sm:text-[10px] tracking-[0.2em] text-[#E53935] uppercase hidden sm:inline-block" style={{ textShadow: isLightMode ? "none" : "0 0 10px rgba(255, 59, 48, 0.5)" }}>Locate Our Dealers</span>
                </div>
              </div>
              <svg className="w-full h-full select-none" viewBox={`0 0 ${mapWidth} ${mapHeight}`} xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="ray-gradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FF3B30" stopOpacity="1" /><stop offset="100%" stopColor="#FF3B30" stopOpacity="0.0" /></linearGradient>
                  <radialGradient id="glow-radial" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#FF3B30" stopOpacity="0.8" /><stop offset="100%" stopColor="#FF3B30" stopOpacity="0" /></radialGradient>
                  <filter id="glow-border" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                </defs>
                <g style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transformOrigin: "0 0", transition: "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)" }}>
                  <g style={{ transform: "rotate(-10deg) scaleY(0.65)", transformOrigin: "250px 205px" }}>
                    {Array.from({ length: 12 }).map((_, idx) => (
                      <g key={`extr-layer-${idx}`} style={{ transform: `translate(0px, ${idx * 0.8}px)` }} className="pointer-events-none">
                        {telanganaGeo && <path d={getPathData(telanganaGeo.features[0].geometry)} fill={isLightMode ? "#cbd5e0" : "#020813"} stroke={isLightMode ? "#b2becd" : "#0b203c"} strokeWidth={1} strokeLinejoin="round" />}
                        {andhraGeo && <path d={getPathData(andhraGeo.features[0].geometry)} fill={isLightMode ? "#cbd5e0" : "#020813"} stroke={isLightMode ? "#b2becd" : "#0b203c"} strokeWidth={1} strokeLinejoin="round" />}
                      </g>
                    ))}
                    {telanganaGeo && <path d={getPathData(telanganaGeo.features[0].geometry)} onClick={() => handleStateChange("Telangana")} className={`transition-all duration-500 outline-none cursor-pointer ${selectedState === "Telangana" ? (isLightMode ? "fill-[#005a9c]/15" : "fill-[#0a2347]") : (isLightMode ? "fill-[#005a9c]/3 hover:fill-[#005a9c]/8" : "fill-[#051429] hover:fill-[#081e3d]")} ${selectedState === "Telangana" ? "" : (isLightMode ? "hover:stroke-[#005a9c] hover:stroke-[1.5px]" : "hover:stroke-[#00f0ff] hover:stroke-[1.5px]")}`} stroke={selectedState === "Telangana" ? (isLightMode ? "#005a9c" : "#00f0ff") : (isLightMode ? "rgba(0, 90, 156, 0.25)" : "#005a9c")} strokeWidth={selectedState === "Telangana" ? 1.8 : 1} strokeLinejoin="round" filter={selectedState === "Telangana" && !isLightMode ? "url(#glow-border)" : undefined} />}
                    {andhraGeo && <path d={getPathData(andhraGeo.features[0].geometry)} onClick={() => handleStateChange("Andhra Pradesh")} className={`transition-all duration-500 outline-none cursor-pointer ${selectedState === "Andhra Pradesh" ? (isLightMode ? "fill-[#005a9c]/15" : "fill-[#0a2347]") : (isLightMode ? "fill-[#005a9c]/3 hover:fill-[#005a9c]/8" : "fill-[#051429] hover:fill-[#081e3d]")} ${selectedState === "Andhra Pradesh" ? "" : (isLightMode ? "hover:stroke-[#005a9c] hover:stroke-[1.5px]" : "hover:stroke-[#00f0ff] hover:stroke-[1.5px]")}`} stroke={selectedState === "Andhra Pradesh" ? (isLightMode ? "#005a9c" : "#00f0ff") : (isLightMode ? "rgba(0, 90, 156, 0.25)" : "#005a9c")} strokeWidth={selectedState === "Andhra Pradesh" ? 1.8 : 1} strokeLinejoin="round" filter={selectedState === "Andhra Pradesh" && !isLightMode ? "url(#glow-border)" : undefined} />}
                    {telanganaGeo && <text x={telanganaCenter[0]} y={telanganaCenter[1]} className={`font-sans font-black text-[12px] uppercase tracking-[0.3em] pointer-events-none select-none transition-colors duration-500 ${isLightMode ? "fill-[#005a9c]" : "fill-white"}`} opacity={selectedState === "Telangana" || selectedState === "All" ? 0.75 : 0.25} textAnchor="middle">TELANGANA</text>}
                    {andhraGeo && <text x={andhraCenter[0]} y={andhraCenter[1] + 15} className={`font-sans font-black text-[12px] uppercase tracking-[0.3em] pointer-events-none select-none transition-colors duration-500 ${isLightMode ? "fill-[#005a9c]" : "fill-white"}`} opacity={selectedState === "Andhra Pradesh" || selectedState === "All" ? 0.75 : 0.25} textAnchor="middle">ANDHRA PRADESH</text>}
                    {connections.map(([x1, y1, x2, y2, key]) => <line key={key} x1={x1} y1={y1} x2={x2} y2={y2} stroke={isLightMode ? "#005a9c" : "#00f0ff"} strokeWidth={0.8} strokeDasharray="2.5 1.5" opacity={isLightMode ? 0.25 : 0.16} className="pointer-events-none" />)}
                    {filteredDealers.map((dealer) => {
                      const [x, y] = project(dealer.lon, dealer.lat);
                      const isActive = activeDealer?.id === dealer.id;
                      return (
                        <g key={dealer.id} transform={`translate(${x}, ${y})`} className="cursor-pointer group/pin" onClick={() => handleSelectDealer(dealer)}>
                          <g style={{ transform: "scaleY(1.54) rotate(10deg)", transformOrigin: "0px 0px" }}>
                            <circle r={16} className={`fill-[#FF3B30]/25 transition-all duration-300 scale-[0.6] group-hover/pin:scale-100 ${isActive ? "scale-100 opacity-70 animate-ping" : "opacity-0"}`} />
                            <line x1={0} y1={0} x2={0} y2={28} stroke="url(#ray-gradient)" strokeWidth={1.5} className="opacity-95 animate-pulse" />
                            <ellipse cx={0} cy={28} rx={6} ry={2} fill="url(#glow-radial)" className="opacity-90 animate-pulse" />
                            <path d="M0,0 C-4.5,-4.5 -6.5,-9 -6.5,-13 C-6.5,-17 -3.5,-20 0,-20 C3.5,-20 6.5,-17 6.5,-13 C6.5,-9 4.5,-4.5 0,0 Z" fill={isActive ? "#FF3B30" : "#C62828"} stroke="#ffffff" strokeWidth={isActive ? 1.5 : 1} className="transition-all duration-300" style={{ filter: isActive ? "drop-shadow(0 0 6px rgba(255, 59, 48, 0.6))" : "none" }} />
                            <circle cx={0} cy={-13} r={2.0} fill="#ffffff" />
                            <g className="opacity-0 group-hover/pin:opacity-100 transition-opacity duration-300 pointer-events-none translate-y-[-24px]">
                              <rect x={-45} y={-18} width={90} height={17} rx={4} fill={isLightMode ? "#ffffff" : "#030C16"} stroke={isLightMode ? "rgba(0,0,0,0.08)" : "rgba(255, 255, 255, 0.12)"} strokeWidth={1} /><text y={-7} textAnchor="middle" fontSize="8.5" fontWeight="black" fontFamily="sans-serif" className={`uppercase tracking-wider font-sans transition-colors duration-500 ${isLightMode ? "fill-[#08111C]" : "fill-white"}`}>{dealer.district}</text>
                            </g>
                          </g>
                        </g>
                      );
                    })}
                  </g>
                </g>
              </svg>
              <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-20">
                <button onClick={() => handleZoom("in")} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shadow-lg border transition-all duration-300 cursor-pointer outline-none ${isLightMode ? "border-black/[0.06] bg-white text-[#08111C] hover:border-[#005a9c]/50 hover:bg-[#005a9c]/5 hover:text-[#005a9c]" : "border-white/10 bg-[#030c16]/85 text-white hover:border-[#00f0ff]/50 hover:bg-[#00f0ff]/5 hover:text-[#00f0ff]"}`} title="Zoom In">+</button>
                <button onClick={() => handleZoom("out")} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shadow-lg border transition-all duration-300 cursor-pointer outline-none ${isLightMode ? "border-black/[0.06] bg-white text-[#08111C] hover:border-[#005a9c]/50 hover:bg-[#005a9c]/5 hover:text-[#005a9c]" : "border-white/10 bg-[#030c16]/85 text-white hover:border-[#00f0ff]/50 hover:bg-[#00f0ff]/5 hover:text-[#00f0ff]"}`} title="Zoom Out">−</button>
                <button onClick={resetView} className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg border transition-all duration-300 cursor-pointer outline-none ${isLightMode ? "border-black/[0.06] bg-white text-[#08111C] hover:border-[#005a9c]/50 hover:bg-[#005a9c]/5 hover:text-[#005a9c]" : "border-white/10 bg-[#030c16]/85 text-white hover:border-[#00f0ff]/50 hover:bg-[#00f0ff]/5 hover:text-[#00f0ff]"}`} title="Reset View"><svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}><circle cx="12" cy="12" r="3" /><circle cx="12" cy="12" r="9" /></svg></button>
              </div>
              <div className={`absolute bottom-5 left-5 font-mono text-[9px] uppercase flex flex-col gap-0.5 pointer-events-none select-none z-10 transition-colors duration-500 ${isLightMode ? "text-slate-400" : "text-slate-500/80"}`}>
                <span>SYS: IN-WGS84 // LAT-LON</span>
                <span>DATA REF: TG-AP STATE BDY // 3D PROJ</span>
              </div>
              <AnimatePresence mode="wait">
                {activeDealer && (
                  <motion.div key={`floating-${activeDealer.id}`} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.3 }} className={`absolute right-[100px] bottom-[14px] w-[310px] p-5 rounded-xl border backdrop-blur-md transition-all duration-300 z-20 text-left hidden lg:block ${isLightMode ? "border-black/[0.06] bg-white/95 shadow-[0_10px_30px_rgba(0,0,0,0.1),0_0_15px_rgba(229,57,53,0.04)] hover:border-[#E53935]/30" : "border-white/[0.08] bg-[#030c16]/95 shadow-[0_10px_30px_rgba(0,0,0,0.6),0_0_15px_rgba(255,59,48,0.06)] hover:border-[#FF3B30]/30"}`}>
                    <span className="text-[10px] font-black text-[#E53935] uppercase tracking-widest block mb-1">{activeDealer.state} • {activeDealer.district} District</span>
                    <h4 className={`font-sans font-black text-[16px] sm:text-[17px] tracking-tight uppercase leading-snug mb-3.5 transition-colors duration-500 ${isLightMode ? "text-[#08111C]" : "text-white"}`}>{activeDealer.name}</h4>
                    <div className={`font-sans font-bold text-[12px] sm:text-[12.5px] leading-relaxed mb-4.5 transition-colors duration-500 ${isLightMode ? "text-[#374151]" : "text-slate-300"}`}>
                      <p className="flex items-start gap-3 mb-2.5"><svg className="w-4.5 h-4.5 text-[#E53935] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg><span>{activeDealer.address}</span></p>
                      <p className="flex items-center gap-3"><svg className="w-4.5 h-4.5 text-[#E53935] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg><span>{activeDealer.phone}</span></p>
                    </div>
                    <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activeDealer.name + " " + activeDealer.address)}`} target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#E53935] text-white font-sans font-black text-[11px] tracking-widest uppercase shadow-md transition-all duration-300 hover:bg-[#d32f2f] hover:shadow-lg hover:shadow-[#E53935]/15 cursor-pointer"><span>Get Directions</span><svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg></a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <AnimatePresence mode="wait">
              {activeDealer && (
                <motion.div key={`mobile-${activeDealer.id}`} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }} className={`mt-6 w-full p-5 rounded-xl border backdrop-blur-md shadow-2xl z-20 text-left lg:hidden ${isLightMode ? "border-black/[0.05] bg-white/95" : "border-white/[0.08] bg-[#051120]/80"}`}>
                  <span className="text-[10px] font-black text-[#E53935] uppercase tracking-widest block mb-1">{activeDealer.state} • {activeDealer.district} District</span>
                  <h4 className={`font-sans font-black text-[16px] sm:text-[17px] tracking-tight uppercase leading-snug mb-3.5 transition-colors duration-500 ${isLightMode ? "text-[#08111C]" : "text-white"}`}>{activeDealer.name}</h4>
                  <div className={`font-sans font-bold text-[12px] sm:text-[12.5px] leading-relaxed mb-4.5 transition-colors duration-500 ${isLightMode ? "text-[#374151]" : "text-slate-300"}`}>
                    <p className="flex items-start gap-3 mb-2.5"><svg className="w-4.5 h-4.5 text-[#E53935] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg><span>{activeDealer.address}</span></p>
                    <p className="flex items-center gap-3"><svg className="w-4.5 h-4.5 text-[#E53935] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg><span>{activeDealer.phone}</span></p>
                  </div>
                  <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activeDealer.name + " " + activeDealer.address)}`} target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#E53935] text-white font-sans font-black text-[11px] tracking-widest uppercase shadow-md transition-all duration-300 hover:bg-[#d32f2f] hover:shadow-lg hover:shadow-[#E53935]/15 cursor-pointer"><span>Get Directions</span><svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg></a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
