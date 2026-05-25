import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  ShieldAlert, 
  Store, 
  Navigation, 
  Layers, 
  Grid, 
  ArrowRight,
  Clock,
  MapPin,
  Smartphone,
  Server
} from "lucide-react";
import { motion } from "motion/react";

interface LaunchpadProps {
  onSelectApp: (path: string) => void;
}

export default function Launchpad({ onSelectApp }: LaunchpadProps) {
  const [bengaliTime, setBengaliTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      };
      setBengaliTime(now.toLocaleTimeString("bn-BD", options));
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const apps = [
    {
      id: "customer",
      name: "একতা কাস্টমার সুপার অ্যাপ",
      englishName: "Customer Super-App",
      desc: "গ্রোসারি ও তাজা খাবার কেনাকাটা, রেন্টাল এসি কার বুকিং, দ্রুত পার্সেল ডেলিভারি ও বাসা-বাড়ি মেরামত সার্ভিসের ওয়ান-স্টপ গ্রাহক টার্মিনাল।",
      icon: <Sparkles className="h-6 w-6 text-indigo-600" />,
      colorClass: "bg-indigo-50 text-indigo-700 hover:border-indigo-400 border-indigo-100",
      iconContainerClass: "bg-indigo-100/80 border-indigo-200",
      btnClass: "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/20",
      path: "/customer",
      badge: "জনপ্রিয় ও সক্রিয়"
    },
    {
      id: "admin",
      name: "কেন্দ্রীয় অ্যাডমিন প্যানেল",
      englishName: "Admin Control Center",
      desc: "প্ল্যাটফর্মের ট্র্যাকিং ওভারসাইট, সচল অর্ডার ও রান বুকিং স্ট্যাটাস বদলানো, ক্যাটালগ মডিউল প্রডাক্ট যুক্ত করা ও গ্রাহক ওয়ালেট ব্যালেন্স নিয়ন্ত্রণ কেন্দ্র।",
      icon: <ShieldAlert className="h-6 w-6 text-rose-600" />,
      colorClass: "bg-rose-50 text-rose-700 hover:border-rose-400 border-rose-100",
      iconContainerClass: "bg-rose-100/80 border-rose-250",
      btnClass: "bg-rose-600 hover:bg-rose-700 shadow-rose-600/20",
      path: "/admin",
      badge: "সিস্টেম অপারেশন"
    },
    {
      id: "seller",
      name: "মার্চেন্ট সেলার ড্যাশবোর্ড",
      englishName: "Merchant Storefront",
      desc: "খুচরা বিক্রেতাদের প্রফেশনাল ইনভেন্টরি কন্ট্রোল, সরাসরি ক্যাটালগ প্রোডাক্টের লাইভ প্রাইসিং আপডেট, স্টক ম্যানেজমেন্ট এবং কাস্টমার সেলস ট্র্যাকার।",
      icon: <Store className="h-6 w-6 text-amber-600" />,
      colorClass: "bg-amber-50 text-amber-750 hover:border-amber-400 border-amber-100",
      iconContainerClass: "bg-amber-100/80 border-amber-250",
      btnClass: "bg-amber-505 bg-amber-600 hover:bg-amber-700 shadow-amber-600/20",
      path: "/seller",
      badge: "স্টোর ও ইনভেন্টরি"
    },
    {
      id: "rider",
      name: "রাইডার ডেলিভারি টার্মিনাল",
      englishName: "Rider Fleet App",
      desc: "ডেলিভারি রাইডার ও চালকদের জন্য নির্ধারিত সচল ট্রিপ ট্র্যাকিং, ম্যাপ রাউটিং, রিয়েল-টাইম অর্ডার স্ট্যাটাস আপডেট এবং আজকের ট্রিপ ডেলিভারি ও কমিশন হিসাব ড্যাশবোর্ড।",
      icon: <Navigation className="h-6 w-6 text-emerald-600" />,
      colorClass: "bg-emerald-50 text-emerald-700 hover:border-emerald-400 border-emerald-100",
      iconContainerClass: "bg-emerald-100/90 border-emerald-250",
      btnClass: "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/25",
      path: "/rider",
      badge: "রাইড ও ডেলিভারি"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans selection:bg-indigo-500 selection:text-white flex flex-col justify-between py-12 px-4 md:px-8 relative overflow-hidden">
      {/* Decorative Radial Gradients */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Launcher Container */}
      <div className="w-full max-w-5xl mx-auto space-y-12 z-10 my-auto">
        
        {/* Launcher Top Brand Row */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-indigo-400 bg-indigo-500/10 px-4 py-1.5 rounded-full w-max mx-auto border border-indigo-500/20 text-xs font-black tracking-wider uppercase">
            <Layers className="h-4 w-4 animate-spin-slow" />
            <span>একতা মাল্টি-অ্যাপ্লিকেশন সুইট</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-tight">
            একতা স্টোর অ্যাপ্লিকেশন লঞ্চপ্যাড 🚀
          </h1>

          <p className="text-slate-400 max-w-2xl mx-auto text-xs md:text-sm font-semibold leading-relaxed">
            কাস্টমার প্যানেল, অ্যাডমিন, সেলার ও রাইডার এখন ৪টি <span className="text-indigo-400">সম্পূর্ণ স্বাধীন আলাদা আ্যাপলিকেশন</span>। নিচে যেকোনো নির্দিষ্ট মডিউল পছন্দ অনুযায়ী লঞ্চ করতে ক্লিক করুন।
          </p>

          {/* Quick Stats Header */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-3 text-[11.5px] text-slate-400 font-bold">
            <span className="flex items-center gap-1.5 bg-slate-800/80 border border-slate-700/50 px-3.5 py-1.5 rounded-xl">
              <Clock className="h-3.5 w-3.5 text-indigo-400 animate-pulse" />
              <span>সময়: {bengaliTime || "লোডিং..."}</span>
            </span>
            <span className="flex items-center gap-1.5 bg-slate-800/80 border border-slate-700/50 px-3.5 py-1.5 rounded-xl">
              <Smartphone className="h-3.5 w-3.5 text-emerald-400" />
              <span>ডিভাইস ফ্রেম: সম্পূর্ণ স্বাধীন</span>
            </span>
            <span className="flex items-center gap-1.5 bg-slate-800/80 border border-slate-700/50 px-3.5 py-1.5 rounded-xl">
              <Server className="h-3.5 w-3.5 text-rose-450" />
              <span>পদ্ধতি: একক এপিআই মেমোরি</span>
            </span>
          </div>
        </div>

        {/* 4 Separate App Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {apps.map((app, index) => (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className={`group flex flex-col justify-between p-6 rounded-3xl border bg-slate-850/60 border-slate-800 hover:bg-slate-850 transition-all duration-300 hover:shadow-2xl hover:shadow-slate-950 hover:-translate-y-1.5`}
            >
              <div className="space-y-4">
                {/* Header card indicator */}
                <div className="flex justify-between items-start">
                  <div className={`p-3 rounded-2xl border ${app.iconContainerClass} shadow-inner`}>
                    {app.icon}
                  </div>
                  <span className="text-[10px] bg-slate-800 text-indigo-300 px-2.5 py-1 rounded-lg font-black border border-slate-700 tracking-wider">
                    {app.badge}
                  </span>
                </div>

                {/* Typography metadata */}
                <div className="space-y-1.5">
                  <h3 className="text-lg md:text-xl font-bold text-slate-100 flex items-center gap-2 group-hover:text-white transition">
                    <span>{app.name}</span>
                    <span className="text-slate-500 text-xs tracking-tight">({app.englishName})</span>
                  </h3>
                  <p className="text-slate-450 text-xs md:text-[12.5px] leading-relaxed font-semibold">
                    {app.desc}
                  </p>
                </div>
              </div>

              {/* Action trigger button */}
              <div className="pt-6">
                <button
                  onClick={() => onSelectApp(app.path)}
                  className={`w-full py-3.5 px-4 rounded-2xl flex items-center justify-center gap-2 cursor-pointer font-bold text-xs text-white transition duration-200 active:scale-95 border border-white/5 shadow-md ${app.btnClass}`}
                >
                  <span>লঞ্চ করুন</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1.5 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Small Bengal Disclaimer Footnote */}
      <div className="w-full text-center text-slate-600 text-[10.5px] font-bold z-10 pt-10">
        🍁 একতা স্টোর সুপার অ্যাপ ডেভেলপমেন্ট ফ্রেমওয়ার্ক • গণপ্রজাতন্ত্রী বাংলাদেশ © ২০২৬
      </div>
    </div>
  );
}
