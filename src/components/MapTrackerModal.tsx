import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, MapPin, Navigation, Phone, Compass, Clock, Play, Pause, RotateCcw, Sliders, Map, Activity, List, Share2 } from "lucide-react";

interface MapTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
  trackerType: "order" | "car" | "parcel" | "service";
  data: any; // Order, CarBooking, ParcelBooking, or ServiceBooking
  userAddress: string;
}

export default function MapTrackerModal({
  isOpen,
  onClose,
  trackerType,
  data,
  userAddress,
}: MapTrackerModalProps) {
  if (!isOpen || !data) return null;

  // Animation and progress states
  const [progress, setProgress] = useState<number>(35); // Initial percentage along the road
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [showNotification, setShowNotification] = useState<string>("");
  const [liveSpeed, setLiveSpeed] = useState<number>(32);
  const [viewMode, setViewMode] = useState<"map" | "list">("map");

  const handleShareLocation = () => {
    const idVal = data.id || data.orderId || Math.floor(100000 + Math.random() * 900000);
    const origin = typeof window !== "undefined" ? window.location.origin : "https://ekota.app";
    const deepLink = `${origin}/track/live?type=${trackerType}&id=${idVal}&expire=${Date.now() + 600000}`;
    
    let success = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(deepLink);
        success = true;
      }
    } catch (e) {
      // Ignored, proceed to fallback
    }

    if (!success) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = deepLink;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch (err) {
        console.error("Fallback copy failed", err);
      }
    }
    
    setShowNotification("📍 লাইভ ট্র্যাকিং লিংক কপি হয়েছে! (১০ মিনিট কার্যকর) 🔗");
    setTimeout(() => {
      setShowNotification("");
    }, 4000);
  };

  const getCheckpoints = () => {
    switch (trackerType) {
      case "order":
        return [
          { name: "অর্ডার গ্রহণ ও প্যাকেজিং সম্পন্ন", desc: "একতা হাব থেকে কুরিয়ার সংগ্রহ", minProgress: 0, status: progress >= 15 ? "completed" : progress > 0 ? "active" : "pending" },
          { name: "হাবে রাইডার দ্বারা পার্সেল পিকআপ", desc: "সজীব আহমেদ পণ্য ভেরিফাই করেছেন", minProgress: 15, status: progress >= 40 ? "completed" : progress >= 15 ? "active" : "pending" },
          { name: "প্রধান ট্রাফিক পার ও হাইওয়ে ট্র্যাকিং", desc: "গুলশান-বনানী সংযোগ সড়ক", minProgress: 40, status: progress >= 75 ? "completed" : progress >= 40 ? "active" : "pending" },
          { name: "আপনার স্থানীয় পাড়ায় প্রবেশ", desc: "হাউজরোড সংলগ্ন গেট এলাকায়", minProgress: 75, status: progress >= 95 ? "completed" : progress >= 75 ? "active" : "pending" },
          { name: "ডেলিভারি সম্পন্ন ও স্বাক্ষর", desc: userAddress || "আপনার হোম ঠিকানা", minProgress: 95, status: progress >= 100 ? "completed" : progress >= 95 ? "active" : "pending" },
        ];
      case "car":
        return [
          { name: "বুকিং নিশ্চিত সম্পন্ন", desc: "ড্রাইভার ট্রিপ রাইড এক্সেপ্ট করেছেন", minProgress: 0, status: progress >= 15 ? "completed" : progress > 0 ? "active" : "pending" },
          { name: "পিকআপ লোকেশনে আগমন", desc: data.pickupAddress || "আপনার পিকআপ লোকেশন", minProgress: 15, status: progress >= 45 ? "completed" : progress >= 15 ? "active" : "pending" },
          { name: "যাত্রা শুরু ও রানিং ট্রিপ", desc: "যাত্রী গাড়িতে উঠেছেন ও ট্রিপ শুরু", minProgress: 45, status: progress >= 75 ? "completed" : progress >= 45 ? "active" : "pending" },
          { name: "মহাসড়ক অতিক্রম ও মধ্যবর্তী রুট", desc: "স্পিড স্বাভাবিক গতিতে চলছে", minProgress: 75, status: progress >= 95 ? "completed" : progress >= 75 ? "active" : "pending" },
          { name: "গন্তব্যস্থলে পৌঁছানো", desc: data.destinationAddress || "আপনার গন্তব্য স্থান", minProgress: 95, status: progress >= 100 ? "completed" : progress >= 95 ? "active" : "pending" },
        ];
      case "parcel":
        return [
          { name: "পার্সেল রিকোয়েস্ট গ্রহণ", desc: "সিস্টেমে কুরিয়ার বুকিং সফল", minProgress: 0, status: progress >= 15 ? "completed" : progress > 0 ? "active" : "pending" },
          { name: "সংগ্রহস্থলে আগমন (পিকআপ)", desc: data.pickupAddress || "পার্সেল সংগ্রহস্থল", minProgress: 15, status: progress >= 40 ? "completed" : progress >= 15 ? "active" : "pending" },
          { name: "পার্সেল ভেরিফিকেশন ও ট্রানজিট", desc: "নিরাপদ প্যাকেজিং সিলসহ রানিং", minProgress: 40, status: progress >= 75 ? "completed" : progress >= 40 ? "active" : "pending" },
          { name: "ডেলিভারি এরিয়া পৌঁছানো", desc: "ক্যাপ্টেন আপনার এরিয়া তে আছেন", minProgress: 75, status: progress >= 95 ? "completed" : progress >= 75 ? "active" : "pending" },
          { name: "গ্রাহকের হাতে পার্সেল হস্তান্তর", desc: data.dropAddress || "পার্সেল গন্তব্য", minProgress: 95, status: progress >= 100 ? "completed" : progress >= 95 ? "active" : "pending" },
        ];
      case "service":
      default:
        return [
          { name: "সার্ভিস বুকিং নিশ্চিত", desc: "সিস্টেম দ্বারা স্পেশালিস্ট নিশ্চিত করা হয়েছে", minProgress: 0, status: progress >= 20 ? "completed" : progress > 0 ? "active" : "pending" },
          { name: "প্রয়োজনীয় মালামাল সংগ্রহ ও প্রস্তুতি", desc: "টেকনিশিয়ান প্রয়োজনীয় মালামাল রেডি করেছেন", minProgress: 20, status: progress >= 50 ? "completed" : progress >= 20 ? "active" : "pending" },
          { name: "গ্রাহকের ঠিকানার দিকে রওনা", desc: "জরুরি ড্রেস ও টুলস ব্যাগসহ রানিং", minProgress: 50, status: progress >= 85 ? "completed" : progress >= 50 ? "active" : "pending" },
          { name: "আপনার বাসায় এসে সেবা প্রদান শুরু", desc: data.address || "আপনার বাসা 🏠", minProgress: 85, status: progress >= 100 ? "completed" : progress >= 85 ? "active" : "pending" },
        ];
    }
  };

  const requestRef = useRef<number | null>(null);
  const previousTimeRef = useRef<number | null>(null);

  // Auto progression of rider
  useEffect(() => {
    let animationFrameId: number;

    const animate = (time: number) => {
      if (isPlaying) {
        if (previousTimeRef.current !== undefined && previousTimeRef.current !== null) {
          const deltaTime = time - previousTimeRef.current;
          // Progress about 2.5% per second
          setProgress((prev) => {
            const next = prev + (2.5 * deltaTime) / 1000;
            return next >= 100 ? 0 : next; // Loop back to 0
          });
        }
      }
      previousTimeRef.current = time;
      animationFrameId = requestAnimationFrame(animate);
    };

    if (isPlaying) {
      animationFrameId = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      previousTimeRef.current = null;
    };
  }, [isPlaying]);

  // Adjust speed randomly to simulate real traffic
  useEffect(() => {
    const speedTimer = setInterval(() => {
      setLiveSpeed((prev) => {
        const diff = Math.floor(Math.random() * 9) - 4; // -4 to +4
        const next = prev + diff;
        return next < 15 ? 18 : next > 45 ? 40 : next;
      });
    }, 3000);
    return () => clearInterval(speedTimer);
  }, []);

  // Determine locations
  const sourceLabel =
    trackerType === "order"
      ? "একতা গ্রোসারি হাব 🏬"
      : trackerType === "car"
      ? data.pickupAddress || "আপনার পিকআপ লোকেশন"
      : trackerType === "parcel"
      ? data.pickupAddress || "পার্সেল সংগ্রহস্থল"
      : "সার্ভিস সাপোর্ট সেন্টার 🔧";

  const destinationLabel =
    trackerType === "order"
      ? userAddress || "আপনার হোম ঠিকানা"
      : trackerType === "car"
      ? data.destinationAddress || "আপনার গন্তব্য স্থান"
      : trackerType === "parcel"
      ? data.dropAddress || "পার্সেল গন্তব্য"
      : "আপনার বাসা 🏠";

  // Coordinates simulating Latitude & Longitude in Dhaka (e.g., Banani/Gulshan area)
  const baseLat = 23.7925;
  const baseLng = 90.4078;
  const currentLat = (baseLat + (progress / 100) * 0.0125).toFixed(5);
  const currentLng = (baseLng + Math.sin((progress * Math.PI) / 50) * 0.004).toFixed(5);

  // Dynamic status messages based on tracker type and progress along route
  const getDynamicStatus = () => {
    const rounded = Math.round(progress);
    if (rounded < 10) return "রাইডার হাবে অর্ডার সংগ্রহ করছেন... 🛒";
    if (rounded < 30) return "রুট ম্যাপ তৈরি করে যাত্রা শুরু করেছেন 🏍️";
    if (rounded < 50) return "প্রধান মহাসড়কের ট্রাফিক পার হচ্ছেন 🚦";
    if (rounded < 70) return "আপনার পাড়ার দিকে সুনির্দিষ্ট গতিতে আসছেন 📍";
    if (rounded < 90) return "মাত্র কয়েক শত মিটার দুরে! বেল বাজানোর প্রস্তুতি নিন 🔔";
    return "আপনার দোড়গোড়ায় হাজির! অনুগ্রহ করে স্বাগত জানান 🎉";
  };

  const currentRStatus = trackerType === "car" 
    ? (progress < 40 ? "ড্রাইভার আপনার দিকে রওনা হয়েছেন 🚗" : progress < 90 ? "ড্রাইভার আপনাকে নিয়ে গন্তব্যে যাচ্ছেন" : "গন্তব্যে পৌঁছে গেছেন!")
    : trackerType === "parcel"
    ? (progress < 35 ? "রাইডার পার্সেল সংগ্রহে আসছেন 📦" : progress < 85 ? "পার্সেল নিয়ে দ্রুত অগ্রসর হচ্ছেন" : "পার্সেল সফলভাবে ডেলিভারি হয়েছে")
    : trackerType === "service"
    ? (progress < 45 ? "টেকনিশিয়ান প্রয়োজনীয় যন্ত্রপাতি নিয়ে রওনা হয়েছেন 🔧" : "আপনার বাসার নিকটবর্তী অবস্থানে আছেন")
    : getDynamicStatus();

  // Choose appropriate vehicle / emoji
  const getVehicleEmoji = () => {
    if (trackerType === "car") return "🚗";
    if (trackerType === "parcel") return "📦";
    if (trackerType === "service") return "🔧";
    return "🏍️";
  };

  // Helper to trigger alert dialog simulation
  const handleCallAction = () => {
    const phone = data.driverPhone || data.expertPhone || "০১৮৭৩-৩৪৫৬৭২";
    const name = data.driverName || data.expertName || "সজীব আহমেদ (রানিং রাইডার)";
    setShowNotification(`📞 ${name} কে কল দেওয়া হচ্ছে (${phone})...`);
    setTimeout(() => {
      setShowNotification("");
    }, 4500);
  };

  // Path coordinates for a beautiful curvy visual SVG highway
  // Width: 500, Height: 260
  const pathD = "M 50 180 Q 150 60, 240 160 T 450 80";

  // Calculate approximate SVG position along path for the vehicle
  // Quick mathematical approximation of Bezier Q & T curves for smooth visualization
  const getPointOnPath = (pct: number) => {
    const t = pct / 100;
    // Approximating the curvy path layout
    // Q: M 50 180 -> Q 150 60 -> T 240 160 -> T 450 80
    let x = 50 + t * 400;
    let y = 180;

    if (t < 0.5) {
      const nt = t / 0.5;
      // First curve (quadratic): P0=(50,180), P1=(150,60), P2=(240,160)
      const x0 = 50, y0 = 180;
      const x1 = 150, y1 = 60;
      const x2 = 240, y2 = 160;
      x = (1-nt)*(1-nt)*x0 + 2*(1-nt)*nt*x1 + nt*nt*x2;
      y = (1-nt)*(1-nt)*y0 + 2*(1-nt)*nt*y1 + nt*nt*y2;
    } else {
      const nt = (t - 0.5) / 0.5;
      // Second curve: P0=(240,160), P1=(330,260) approx, P2=(450,80)
      const x0 = 240, y0 = 160;
      const x1 = 330, y1 = 245;
      const x2 = 450, y2 = 80;
      x = (1-nt)*(1-nt)*x0 + 2*(1-nt)*nt*x1 + nt*nt*x2;
      y = (1-nt)*(1-nt)*y0 + 2*(1-nt)*nt*y1 + nt*nt*y2;
    }
    return { x, y };
  };

  const vehiclePos = getPointOnPath(progress);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Blur overlay background */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
        />

        {/* Modal Main container */}
        <motion.div
          initial={{ scale: 0.92, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0, y: 15 }}
          transition={{ type: "spring", stiffness: 280, damping: 25 }}
          className="relative w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col z-10"
        >
          {/* Header */}
          <div className="bg-indigo-950 text-white px-5 py-4 flex justify-between items-center border-b border-indigo-900 relative">
            <div className="absolute top-0 right-0 bottom-0 left-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.2),transparent)] pointer-events-none" />
            
            <div className="flex items-center gap-2.5 relative z-10">
              <div className="h-9 w-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white text-lg">
                <Map className="h-4.5 w-4.5 text-indigo-100" />
              </div>
              <div>
                <h3 className="font-display font-black text-sm tracking-tight">লাইভ রুট ট্র্যাকার ম্যাপ</h3>
                <p className="text-[10px] text-indigo-300 font-bold leading-none mt-1 uppercase tracking-wider">
                  {trackerType === "order" ? "Food & Grocery Delivery" : trackerType === "car" ? "Cab Sharing Route" : trackerType === "parcel" ? "Express Parcel Courier" : "Specialist Service Provider"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 relative z-10">
              <button
                id="btn-toggle-view-mode"
                onClick={() => setViewMode(prev => prev === "map" ? "list" : "map")}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 active:scale-95 rounded-xl text-[11px] font-bold text-white transition duration-200 cursor-pointer border border-white/5"
              >
                {viewMode === "map" ? (
                  <>
                    <List className="h-3.5 w-3.5" />
                    <span>লিস্ট ভিউ</span>
                  </>
                ) : (
                  <>
                    <Map className="h-3.5 w-3.5" />
                    <span>ম্যাপ ভিউ</span>
                  </>
                )}
              </button>

              <button
                id="btn-share-location"
                onClick={handleShareLocation}
                title="Share Live Location"
                className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-550 active:scale-95 rounded-xl text-[11px] font-bold text-white transition duration-200 cursor-pointer border border-emerald-500 shadow-sm shadow-emerald-950/40"
              >
                <Share2 className="h-3.5 w-3.5 text-emerald-100 animate-pulse" />
                <span>Share Live Location</span>
              </button>

              <button
                id="btn-close-map-modal"
                onClick={onClose}
                className="p-1.5 hover:bg-white/10 rounded-xl text-slate-300 hover:text-white transition duration-200 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Call simulator overlay notice */}
          <AnimatePresence>
            {showNotification && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute top-16 left-4 right-4 bg-emerald-600 text-white font-bold p-3 rounded-2xl text-xs flex items-center gap-2 shadow-lg z-50 text-center justify-center"
              >
                <div className="h-2 w-2 rounded-full bg-white animate-ping" />
                <span>{showNotification}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Dynamic Mock Map Section or Checkpoints List */}
          {viewMode === "map" ? (
            <div className="relative bg-slate-100 h-64 md:h-72 border-b border-slate-200 overflow-hidden select-none">
              {/* Visual background grids simulating block structures & water body */}
              <svg className="absolute inset-0 w-full h-full text-slate-200" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Grid block representation */}
                <defs>
                  <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <rect width="40" height="40" fill="#f8fafc" />
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#mapGrid)" />

                {/* Mock Lake/River structure for aesthetics */}
                <path d="M 0 220 Q 150 200, 220 260 L 0 260 Z" fill="#e0f2fe" opacity="0.6" / >
                <path d="M 280 0 Q 340 80, 500 40 L 500 0 Z" fill="#e0f2fe" opacity="0.4" />
                
                {/* Botanical green parks representation */}
                <rect x="20" y="20" width="80" height="50" rx="12" fill="#dcfce7" opacity="0.5" />
                <rect x="360" y="150" width="100" height="70" rx="16" fill="#dcfce7" opacity="0.5" />

                {/* City blocks text label for background design */}
                <text x="50" y="45" fill="#94a3b8" fontSize="8" fontWeight="bold">বনানী লেকভিউ পার্ক</text>
                <text x="380" y="190" fill="#94a3b8" fontSize="8" fontWeight="bold">গুলশান সেন্ট্রাল পার্ক</text>

                {/* The underlying visual highway route trace */}
                <path
                  d={pathD}
                  fill="none"
                  stroke="#cbd5e1"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <path
                  d={pathD}
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray="8 6"
                  className="animate-[dash_20s_linear_infinite]"
                />

                {/* Source/Warehouse marker pin */}
                <g transform="translate(50, 180)">
                  <circle cx="0" cy="0" r="14" fill="#a5b4fc" opacity="0.4" className="animate-ping" />
                  <circle cx="0" cy="0" r="8" fill="#4f46e5" />
                  <circle cx="0" cy="0" r="3" fill="#ffffff" />
                </g>

                {/* Destination address marker pin */}
                <g transform="translate(450, 80)">
                  <circle cx="0" cy="0" r="18" fill="#fca5a5" opacity="0.5" className="animate-ping" />
                  <circle cx="0" cy="0" r="9" fill="#ef4444" />
                  <path d="M -3 -3 L 3 3 M 3 -3 L -3 3" stroke="#ffffff" strokeWidth="1.5" />
                </g>
              </svg>

              {/* Static Overlay Labels on Map */}
              <div className="absolute top-[188px] left-[25px] bg-white border border-slate-200 rounded-lg px-2 py-0.5 text-[8.5px] font-bold text-slate-700 shadow-sm flex items-center gap-1 z-10 max-w-[140px] truncate">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 inline-block" />
                <span>{trackerType === "order" ? "একতা গ্রোসারি" : "পিকআপ পয়েন্ট"}</span>
              </div>

              <div className="absolute top-[48px] right-[10px] bg-indigo-900 border border-indigo-950 text-white rounded-lg px-2 py-0.5 text-[8.5px] font-bold shadow-md flex items-center gap-1 z-10 max-w-[140px] truncate">
                <span className="h-1.5 w-1.5 rounded-full bg-red-400 inline-block animate-pulse" />
                <span className="truncate">{destinationLabel}</span>
              </div>

              {/* Moving rider visual model (The absolute high fidelity marker) */}
              <div 
                className="absolute pointer-events-none transition-all duration-300 ease-out"
                style={{ 
                  left: `${vehiclePos.x - 16}px`, 
                  top: `${vehiclePos.y - 25}px` 
                }}
              >
                <div className="flex flex-col items-center">
                  {/* Rider direction pointer indicator */}
                  <span className="text-xl bg-white/90 p-1.5 rounded-full shadow-lg border border-indigo-200 backdrop-blur-xs transform animate-bounce select-none">
                    {getVehicleEmoji()}
                  </span>
                  <div className="w-2.5 h-1.5 bg-indigo-950/20 rounded-full blur-xs mt-0.5" />
                </div>
              </div>

              {/* Map Telemetry floating overlay on the corner (Tech aesthetics pairing) */}
              <div className="absolute bottom-3 left-3 bg-white/80 backdrop-blur-md border border-slate-200/60 rounded-xl p-2.5 text-[9.5px] font-mono font-medium text-slate-700 shadow-md space-y-1">
                <p className="flex items-center gap-1">
                  <Compass className="h-3.5 w-3.5 text-indigo-600 animate-spin" />
                  <span>স্থানাঙ্ক: {currentLat}° N, {currentLng}° E</span>
                </p>
                <p className="flex items-center gap-1">
                  <Activity className="h-3.5 w-3.5 text-indigo-600" />
                  <span>রানিং স্পিড: <strong className="text-slate-900">{liveSpeed} km/h</strong></span>
                </p>
              </div>
            </div>
          ) : (
            <div className="relative bg-slate-50 h-64 md:h-72 border-b border-slate-200 overflow-y-auto p-4 md:p-5 select-none no-scrollbar">
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-indigo-50 border border-indigo-100 p-2.5 rounded-2xl text-[10px] md:text-xs text-indigo-950 font-bold shadow-xs">
                  <span className="flex items-center gap-1.5">
                    <Activity className="h-4 w-4 text-indigo-600 animate-pulse" />
                    <span>চলমান চেকপয়েন্ট খাতা</span>
                  </span>
                  <span className="text-indigo-600 font-mono">অগ্রগতি: {Math.round(progress)}%</span>
                </div>

                <div className="relative pl-6 border-l-2 border-indigo-200/60 space-y-4.5">
                  {getCheckpoints().map((cp, idx) => {
                    let statusColor = "bg-slate-200 text-slate-400 border-slate-300";
                    let textAccent = "text-slate-400";
                    let descAccent = "text-slate-400";

                    if (cp.status === "completed") {
                      statusColor = "bg-emerald-500 text-white border-emerald-500";
                      textAccent = "text-slate-850 font-bold line-through opacity-60";
                      descAccent = "text-slate-500";
                    } else if (cp.status === "active") {
                      statusColor = "bg-indigo-600 text-white border-indigo-600 animate-pulse ring-4 ring-indigo-100";
                      textAccent = "text-indigo-950 font-black";
                      descAccent = "text-indigo-700 font-bold";
                    } else {
                      textAccent = "text-slate-600 font-semibold";
                      descAccent = "text-slate-450";
                    }

                    return (
                      <div key={idx} className="relative transition-all duration-300">
                        {/* Timeline Node Point Dot */}
                        <div className={`absolute -left-[32px] top-1.5 h-4.5 w-4.5 rounded-full border-2 flex items-center justify-center transition-all ${statusColor}`}>
                          {cp.status === "completed" && <span className="text-[10px] font-black">✓</span>}
                          {cp.status === "active" && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                        </div>

                        {/* Content Detail card */}
                        <div className={`p-3 rounded-2xl border transition-all ${
                          cp.status === "active" 
                            ? "bg-white border-indigo-200 shadow-xs"
                            : cp.status === "completed"
                            ? "bg-emerald-50/10 border-emerald-100"
                            : "bg-white/40 border-slate-150"
                        }`}>
                          <div className="flex justify-between items-start gap-2">
                            <div className="min-w-0 flex-1">
                              <h5 className={`text-[12px] leading-tight truncate ${textAccent}`}>{cp.name}</h5>
                              <p className={`text-[10px] mt-1 truncate leading-none ${descAccent}`}>{cp.desc}</p>
                            </div>
                            <span className={`text-[9px] px-2 py-0.5 rounded-full font-black border uppercase tracking-wider shrink-0 select-none ${
                              cp.status === "completed"
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                : cp.status === "active"
                                ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                                : "bg-slate-100 text-slate-400 border-slate-200"
                            }`}>
                              {cp.status === "completed" ? "সম্পন্ন" : cp.status === "active" ? "চলমান" : "অপেক্ষা"}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Controls Box and Simulation Slider */}
          <div className="bg-slate-50 p-4 space-y-4">
            
            {/* Interactive sliders for manual location override */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-500 font-bold px-0.5">
                <span className="flex items-center gap-1">
                  <Sliders className="h-3 w-3 text-indigo-600" />
                  <span>ম্যানুয়াল রুট কন্ট্রোলার</span>
                </span>
                <span className="text-indigo-600 font-display font-black">{Math.round(progress)}% রুট সম্পন্ন</span>
              </div>
              
              <div className="flex items-center gap-3 bg-white p-2.5 rounded-2xl border border-slate-200">
                <span className="text-xs select-none">🏁</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={progress}
                  onChange={(e) => setProgress(Number(e.target.value))}
                  className="flex-1 accent-indigo-600 h-1.5 bg-slate-150 rounded-lg cursor-pointer focus:outline-none"
                />
                <span className="text-xs select-none">🏠</span>
              </div>
            </div>

            {/* Simulated Live Route description banner */}
            <div className="bg-white p-3 rounded-2xl border border-slate-200 flex items-center gap-3 shadow-inner">
              <div className="h-8.5 w-8.5 bg-indigo-50/50 rounded-xl flex items-center justify-center shrink-0">
                <Clock className="h-4.5 w-4.5 text-indigo-600 animate-pulse" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-none mb-1">প্রগ্রেসিভ রিয়েল-টাইম স্ট্যাটাস</p>
                <p className="text-xs text-slate-800 font-black truncate">{currentRStatus}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-xs font-black text-slate-900 leading-none">৳{data.cost || data.totalAmount || "ফ্রি"}</p>
                <p className="text-[9.5px] text-indigo-600 font-bold mt-1 bg-indigo-50 px-1.5 py-0.2 rounded-full inline-block border border-indigo-100/40">
                  {trackerType === "car" ? "ক্যাশ অন ট্রিপ" : trackerType === "parcel" ? "ডেলিভারি চার্জ" : "ডিজিটাল পে"}
                </p>
              </div>
            </div>

            {/* Driver details card and Play/Pause */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2.5">
                <div className="h-10 w-10 bg-indigo-100 rounded-full border border-indigo-200 flex items-center justify-center font-bold text-indigo-700 text-sm overflow-hidden select-none shrink-0 uppercase shadow-sm">
                  {trackerType === "car" ? "🚕" : trackerType === "service" ? "👷" : "🏍️"}
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-800 leading-none">
                    {data.driverName || data.expertName || (trackerType === "parcel" ? "শফিক মিয়া (এক্সপ্রেস)" : "সজীব আহমেদ")}
                  </h4>
                  <p className="text-[10px] text-slate-400 font-bold mt-1 flex items-center gap-1">
                    <span>📱 {data.driverPhone || data.expertPhone || "০১৮৭২-৭৬৫৪৫৬"}</span>
                  </p>
                </div>
              </div>

              {/* Action utilities */}
              <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                <button
                  type="button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-2.5 bg-white hover:bg-slate-100 text-slate-700 rounded-xl border border-slate-200 transition-all flex items-center justify-center cursor-pointer shadow-sm relative group active:scale-95"
                  title={isPlaying ? "বিরতি (Pause animation)" : "চালু করুন (Play animation)"}
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 text-emerald-600" />}
                </button>
                <button
                  type="button"
                  onClick={() => setProgress(0)}
                  className="p-2.5 bg-white hover:bg-slate-100 text-slate-700 rounded-xl border border-slate-200 transition-all flex items-center justify-center cursor-pointer shadow-sm active:scale-95"
                  title="রুট রি-স্টার্ট করুন"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleCallAction}
                  className="bg-indigo-600 hover:bg-indigo-550 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-all flex items-center gap-1.5 shadow-md shadow-indigo-150 cursor-pointer active:scale-95"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>কল দিন</span>
                </button>
              </div>
            </div>

          </div>

          {/* Technical and architectural metadata (No tech-larping guidelines respected with clean footer details) */}
          <div className="bg-white border-t border-slate-100 px-5 py-3 text-[10px] text-slate-400 flex justify-between items-center bg-slate-50/20">
            <span>* ইন্টারেক্টিভ জিপিএস রুট ট্র্যাকার সিমুলেশন খাতা</span>
            <span className="font-bold text-indigo-600">একতা সুপার অ্যাপ 🚀</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
