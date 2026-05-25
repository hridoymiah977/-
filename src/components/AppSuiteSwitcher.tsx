import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Grid, 
  ArrowLeft, 
  Layers, 
  ChevronUp, 
  ChevronDown,
  Sparkles,
  ShieldAlert,
  Store,
  Navigation,
  ExternalLink
} from "lucide-react";

interface AppSuiteSwitcherProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export default function AppSuiteSwitcher({
  currentPath,
  onNavigate
}: AppSuiteSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);

  // If we are on the Launchpad, Customer, Rider, or Seller pages, we do NOT want the switcher shown.
  // It should only be visible in the Admin panel.
  const isExcludedView = currentPath === "/" || currentPath === "/customer" || currentPath === "/rider" || currentPath === "/seller" || currentPath === "" || currentPath !== "/admin";
  if (isExcludedView) return null;

  const getAppMeta = (path: string) => {
    switch (path) {
      case "/admin":
        return {
          label: "এডমিন কন্ট্রোল",
          icon: <ShieldAlert className="h-4.5 w-4.5 text-rose-500 font-bold" />,
          color: "bg-rose-50 border-rose-100 text-rose-800"
        };
      case "/rider":
        return {
          label: "রাইডার ডেলিভারি",
          icon: <Navigation className="h-4.5 w-4.5 text-emerald-550 font-bold" />,
          color: "bg-emerald-50 border-emerald-100 text-emerald-800"
        };
      case "/seller":
        return {
          label: "মার্চেন্ট সেলার",
          icon: <Store className="h-4.5 w-4.5 text-amber-500 font-bold" />,
          color: "bg-amber-50 border-amber-100 text-amber-800"
        };
      default:
        return {
          label: "গ্রাহক সুপার অ্যাপ",
          icon: <Sparkles className="h-4.5 w-4.5 text-indigo-500 font-bold" />,
          color: "bg-indigo-50 border-indigo-100 text-indigo-800"
        };
    }
  };

  const currentApp = getAppMeta(currentPath);

  const appsList: Array<{ path: string; title: string; subtitle: string; icon: string; color: string }> = [
    { 
      path: "/customer", 
      title: "কাস্টমার ক্যাবিনেট", 
      subtitle: "ক্রেতা ও সুপার স্টোর", 
      icon: "👤", 
      color: "bg-indigo-550 text-white border-indigo-500 hover:bg-indigo-600"
    },
    { 
      path: "/admin", 
      title: "অ্যাডমিন কমান্ড সেন্টার", 
      subtitle: "সিস্টেম অপারেশন", 
      icon: "⚙️", 
      color: "bg-rose-600 text-white border-rose-550 hover:bg-rose-750"
    },
    { 
      path: "/rider", 
      title: "রাইডার ডেলিভারি হাব", 
      subtitle: "ডেলিভারি চালক টার্মিনাল", 
      icon: "🏍️", 
      color: "bg-emerald-600 text-white border-emerald-550 hover:bg-emerald-700"
    },
    { 
      path: "/seller", 
      title: "মার্চেন্ট স্টোর সেলস", 
      subtitle: "ইনভেন্টরি ও সেলস", 
      icon: "🏬", 
      color: "bg-amber-600 text-white border-amber-550 hover:bg-amber-700"
    }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 font-sans">
      
      {/* Dropdown Options Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 15 }}
            className="w-[285px] md:w-[310px] bg-slate-900 border border-slate-800 text-white p-5 rounded-3xl shadow-2xl space-y-4 text-xs"
          >
            {/* Header branding */}
            <div className="pb-3 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Layers className="h-4 w-4 text-indigo-400 animate-pulse" />
                <span className="font-extrabold text-[10.5px] tracking-wider uppercase text-slate-200">একতা প্রিমিয়াম সুইট</span>
              </div>
              
              <button 
                onClick={() => {
                  onNavigate("/");
                  setIsOpen(false);
                }}
                className="text-[9.5px] bg-slate-800 hover:bg-indigo-900 text-indigo-300 font-bold px-2 py-1 rounded-lg flex items-center gap-1 cursor-pointer transition"
              >
                <ArrowLeft className="h-2.5 w-2.5" />
                <span>লঞ্চপ্যাড</span>
              </button>
            </div>

            {/* Separate Apps Choice List */}
            <div className="space-y-1.5">
              {appsList.map((app) => {
                const isActive = (currentPath as string) === app.path || (app.path === "/customer" && (currentPath as string) === "/customer");
                return (
                  <button
                    key={app.path}
                    onClick={() => {
                      onNavigate(app.path);
                      setIsOpen(false);
                    }}
                    className={`w-full text-left p-2.5 rounded-2xl flex items-start gap-3 border transition-all duration-200 cursor-pointer text-xs ${
                      isActive
                        ? "bg-slate-800/80 border-slate-750 text-slate-400"
                        : "bg-slate-850 border-slate-800 hover:border-slate-700 hover:bg-slate-800 text-slate-200"
                    }`}
                  >
                    <span className="text-xl shrink-0 mt-0.5">{app.icon}</span>
                    <div className="space-y-0.5">
                      <p className="font-bold tracking-tight text-[11px] flex items-center gap-1.5">
                        <span>{app.title}</span>
                        {isActive && <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>}
                      </p>
                      <p className="text-[9.5px] text-slate-400 leading-tight">
                        {app.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Explanatory subtitle */}
            <p className="text-[9.5px] text-slate-500 font-semibold text-center leading-relaxed bg-slate-950/40 p-2 rounded-xl">
              💡 আপনি যে অ্যাপ্লিকেশনই পছন্দ করুন না কেন, সব ডাটা এবং অর্ডার ব্যাকএন্ডে রিয়েল-টাইমে মেলানো থাকবে।
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Trigger Button Capsule */}
      <button
        id="btn-suite-app-launcher"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 w-max h-12 px-4 shadow-xl shadow-slate-950/40 rounded-2xl cursor-pointer transition-all duration-200 active:scale-95 text-xs text-white"
        title="অ্যাপ্লিকেশন সুইট পরিবর্তন"
      >
        <Grid className="h-4.5 w-4.5 text-indigo-400 animate-spin-slow" />

        {/* Current app pill */}
        <div className="flex items-center gap-1.5">
          <div className={`p-1 rounded-lg flex items-center justify-center border font-extrabold ${currentApp.color}`}>
            {currentApp.icon}
          </div>
          <div className="text-left leading-normal font-sans tracking-tight">
            <span className="block text-[8px] text-indigo-300 font-extrabold uppercase leading-none">সরাসরি অ্যাপস সুইট</span>
            <span className="text-[10px] font-bold text-slate-200">{currentApp.label}</span>
          </div>
        </div>

        {isOpen ? (
          <ChevronDown className="h-4 w-4 text-slate-550" />
        ) : (
          <ChevronUp className="h-4 w-4 text-slate-450" />
        )}
      </button>

    </div>
  );
}
