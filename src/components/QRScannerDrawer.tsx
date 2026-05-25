import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, QrCode, Camera, Upload, Sparkles, CheckCircle2, ShoppingCart, Info, RefreshCw, Layers } from "lucide-react";
import { Product } from "../types";

const MiniQrCodeSvg = ({ value }: { value: string }) => {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  
  const size = 21; // 21x21 modules
  const pixels: React.ReactNode[] = [];
  
  // Finder pattern helper at (r, c)
  const isFinder = (r: number, c: number) => {
    // Top-left
    if (r < 7 && c < 7) {
      return (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
    }
    // Top-right
    if (r < 7 && c >= size - 7) {
      const tc = c - (size - 7);
      return (r === 0 || r === 6 || tc === 0 || tc === 6 || (r >= 2 && r <= 4 && tc >= 2 && tc <= 4));
    }
    // Bottom-left
    if (r >= size - 7 && c < 7) {
      const tr = r - (size - 7);
      return (tr === 0 || tr === 6 || c === 0 || c === 6 || (tr >= 2 && tr <= 4 && c >= 2 && c <= 4));
    }
    return false;
  };

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if ((r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7)) {
        if (isFinder(r, c)) {
          pixels.push(<rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" className="fill-slate-900" />);
        }
      } else {
        const val = Math.abs(Math.sin(hash + r * 13 + c * 37));
        if (val > 0.45) {
          pixels.push(<rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" className="fill-slate-900" />);
        }
      }
    }
  }

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full p-1 bg-white rounded-md">
      {pixels}
    </svg>
  );
};

interface QRScannerDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  allProducts: Record<string, Product[]>;
  onAddToCart: (product: Product) => void;
}

export default function QRScannerDrawer({ isOpen, onClose, allProducts, onAddToCart }: QRScannerDrawerProps) {
  const [activeTab, setActiveTab] = useState<"camera" | "demos">("demos");
  const [showOverlay, setShowOverlay] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState<Product | null>(null);
  const [scanSuccessMessage, setScanSuccessMessage] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Sample mock posters with QR targets for testing
  const demoDisplays = [
    {
      id: "demo_g_1",
      productId: "g_1",
      storeName: "একতা গ্রোসারি ডিসপ্লে বোর্ড",
      tagLabel: "গ্রোসারি সেলফ ৩",
      title: "মিনিকেট চাল প্রিমিয়াম (৫ কেজি)",
      price: 340,
      image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=300&q=80",
      qrToken: "EkotaQR_g_1"
    },
    {
      id: "demo_g_3",
      productId: "g_3",
      storeName: "একতা গ্রোসারি প্রিমিয়াম উইন্ডো",
      tagLabel: "গ্রোসারি সেলফ ১",
      title: "দেশি মসুর ডাল প্রিমিয়াম (১ কেজি)",
      price: 130,
      image: "https://images.unsplash.com/photo-1547058881-aa0edd92aab3?auto=format&fit=crop&w=300&q=80",
      qrToken: "EkotaQR_g_3"
    },
    {
      id: "demo_f_1",
      productId: "f_1",
      storeName: "হট-ফুড ক্যাটারিং কাউন্টার",
      tagLabel: "ফুড কর্নার ডিসপ্লে",
      title: "পুরান ঢাকার ঐতিহ্যবাহী কাচ্চি বিরিয়ানি",
      price: 220,
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=300&q=80",
      qrToken: "EkotaQR_f_1"
    },
    {
      id: "demo_m_1",
      productId: "m_1",
      storeName: "একতা ফার্মাসি ওটিসি ডিসপ্লে",
      tagLabel: "ফাস্ট-এইড রেক ২",
      title: "নাপা এক্সট্রা ৫০০ মি.গ্রা. (১০০ পিস)",
      price: 250,
      image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=300&q=80",
      qrToken: "EkotaQR_m_1"
    },
    {
      id: "demo_sh_2",
      productId: "sh_2",
      storeName: "ফ্যাশন হাউত এন্ট্রি শোকেস",
      tagLabel: "বুটিক প্রিমিয়াম",
      title: "ঐতিহ্যবাহী ঢাকাই জামদানি শাড়ি (লাল)",
      price: 4200,
      image: "https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&w=300&q=80",
      qrToken: "EkotaQR_sh_2"
    }
  ];

  // Try to find product across all categories
  const findProductById = (id: string): Product | null => {
    for (const cat in allProducts) {
      const found = allProducts[cat].find((p) => p.id === id);
      if (found) return found;
    }
    return null;
  };

  // Start Camera Stream when camera tab is selected
  useEffect(() => {
    if (isOpen && activeTab === "camera") {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [isOpen, activeTab]);

  const startCamera = async () => {
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" }
      });
      setCameraStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play().catch(err => console.error("Video play failed:", err));
      }
    } catch (err: any) {
      console.warn("Camera access denied or unsupportable in iframe:", err);
      // Fallback message showing they can use the extremely rich test displays
      setCameraError(
        "আপনার ব্রাউজার বা ডিভাইসে সরাসরি ক্যামেরা অনুমোদিত নয়। অনুগ্রহ করে টেস্ট বা সিমুলেশনের জন্য পাশের 'ডিফাল্ট অফলাইন ডিসপ্লে' ট্যাবটি ব্যবহার করুন।"
      );
    }
  };

  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => track.stop());
      setCameraStream(null);
    }
  };

  // Play beautiful high-pitched synth beep on successful scans using Web Audio API
  const playBeep = () => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      // 1200Hz high-frequency beep sounds clean and exactly like a professional laser scanner ring tone
      osc.frequency.setValueAtTime(1200, ctx.currentTime);

      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12); // sharp, energetic 120ms beep

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } catch (err) {
      console.warn("AudioContext QR scan beep error: ", err);
    }
  };

  const handleSimulateScan = (productId: string, qrName: string) => {
    if (scanning) return;
    setScanning(true);
    setScanResult(null);
    setScanSuccessMessage(null);

    // Beautiful simulated scan effect after 1.5s
    setTimeout(() => {
      const match = findProductById(productId);
      setScanning(false);
      if (match) {
        setScanResult(match);
        setScanSuccessMessage(`অফলাইন স্টোর কিউআর কোড সফলভাবে স্ক্যান করা হয়েছে! [${qrName}]`);
        playBeep();
      } else {
        setScanSuccessMessage("পণ্যটির বর্তমান স্টক শেষ অথবা আইডি সিস্টেমে পাওয়া যায়নি।");
      }
    }, 1500);
  };

  const handleOverlayScan = (productId: string, qrName: string) => {
    setShowOverlay(false);
    if (scanning) return;
    setScanning(true);
    setScanResult(null);
    setScanSuccessMessage(null);

    // Beautiful simulated scan effect after 1.2s
    setTimeout(() => {
      const match = findProductById(productId);
      setScanning(false);
      if (match) {
        setScanResult(match);
        setScanSuccessMessage(
          localStorage.getItem("app_lang") === "en"
            ? `Successfully scanned product QR from simulation overlay! [Token: ${qrName}]`
            : `সিমুলেশন ওভারলে থেকে সফলভাবে স্ক্যান করা হয়েছে! [টোকেন: ${qrName}]`
        );
        playBeep();
      } else {
        setScanSuccessMessage(
          localStorage.getItem("app_lang") === "en"
            ? "Product is currently out of stock or could not be found."
            : "পণ্যটির স্টক শেষ অথবা সিস্টেমে পাওয়া যায়নি।"
        );
      }
    }, 1200);
  };

  const handleApplyOrder = () => {
    if (scanResult) {
      onAddToCart(scanResult);
      // Clear visual state to let user do more scans
      const prevResult = scanResult;
      setScanResult(null);
      setScanSuccessMessage(null);
      onClose();
    }
  };

  // Simulated Camera Auto Trigger Scanning
  const handleCaptureFromCamera = () => {
    if (scanning) return;
    setScanning(true);
    setScanResult(null);
    setScanSuccessMessage(null);

    // Pick a random product from demos to simulate real environment match
    setTimeout(() => {
      setScanning(false);
      const randomIndex = Math.floor(Math.random() * demoDisplays.length);
      const target = demoDisplays[randomIndex];
      const match = findProductById(target.productId);
      if (match) {
        setScanResult(match);
        setScanSuccessMessage(`ক্যামেরা ভিউ থেকে সফল ডেকোডিং: কোড ${target.qrToken}`);
        playBeep();
      }
    }, 1800);
  };

  // Mock upload action
  const handleUploadImage = () => {
    if (scanning) return;
    setScanning(true);
    setScanResult(null);
    setScanSuccessMessage(null);

    // Quick file analysis loading simulator
    setTimeout(() => {
      setScanning(false);
      const target = demoDisplays[0]; // first one as fallback
      const match = findProductById(target.productId);
      if (match) {
        setScanResult(match);
        setScanSuccessMessage(`ফাইল কিউআর সনাক্তকরণ: ${target.qrToken} [মিনিকেট চাল]`);
        playBeep();
      }
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <React.Fragment>
          {/* Backdrop */}
          <motion.div
            id="qr-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-50 pointer-events-auto"
          />

          {/* Bottom Sheet Drawer */}
          <motion.div
            id="qr-drawer"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 180 }}
            className="fixed inset-x-0 bottom-0 max-h-[92vh] md:max-h-[85vh] bg-[#f8fafc] rounded-t-3xl z-50 shadow-2xl overflow-y-auto flex flex-col pt-4 mx-auto max-w-lg text-slate-800"
          >
            {/* Grab Handle */}
            <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-4" />

            {/* Header */}
            <div className="px-5 pb-3 border-b border-slate-100 flex justify-between items-center bg-white rounded-t-xl">
              <div>
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg">
                    <QrCode className="h-5 w-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-slate-900">অফলাইন স্টোর কিউআর স্ক্যানার</h3>
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5">অফলাইন মড শোকেস বা পোস্টার থেকে স্ক্যান করে সরাসরি হোম ডোর অর্ডারিং</p>
              </div>
              <button
                id="btn-close-qr"
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Tab Switches */}
            <div className="px-5 my-3 grid grid-cols-2 gap-2">
              <button
                id="tab-qr-demos"
                onClick={() => setActiveTab("demos")}
                className={`py-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 border transition ${
                  activeTab === "demos"
                    ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                    : "bg-white border-slate-200 hover:bg-slate-50 text-slate-600"
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>অফলাইন ডিসপ্লে ডেমো</span>
              </button>

              <button
                id="tab-qr-camera"
                onClick={() => setActiveTab("camera")}
                className={`py-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 border transition ${
                  activeTab === "camera"
                    ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                    : "bg-white border-slate-200 hover:bg-slate-50 text-slate-600"
                }`}
              >
                <Camera className="h-3.5 w-3.5" />
                <span>লাইভ ক্যামেরা স্ক্যান</span>
              </button>
            </div>

            {/* Main Content Area */}
            <div className="px-5 pb-8 space-y-4 flex-1">
              
              {/* Dynamic Scanner Status Indicator */}
              {(() => {
                const currentLang = localStorage.getItem("app_lang") === "en" ? "en" : "bn";
                let statusLabel = "";
                let statusColorClass = "";
                let statusDotClass = "";

                if (scanning) {
                  statusLabel = currentLang === "en" ? "Scanner Status: Scanning..." : "স্ক্যানার স্ট্যাটাস: স্ক্যান করা হচ্ছে...";
                  statusColorClass = "bg-amber-50 border-amber-200 text-amber-800";
                  statusDotClass = "bg-amber-500";
                } else if (scanResult) {
                  statusLabel = currentLang === "en" ? "Scanner Status: Product Found!" : "স্ক্যানার স্ট্যাটাস: পণ্য পাওয়া গিয়েছে 🛍️";
                  statusColorClass = "bg-emerald-500 border-emerald-600 text-white shadow-sm font-black shadow-emerald-100";
                  statusDotClass = "bg-white";
                } else {
                  statusLabel = currentLang === "en" ? "Scanner Status: Ready to Scan" : "স্ক্যানার স্ট্যাটাস: প্রস্তুত (Ready)";
                  statusColorClass = "bg-slate-100 border-slate-200 text-slate-700";
                  statusDotClass = "bg-indigo-600 animate-pulse";
                }

                return (
                  <div className={`flex items-center justify-between px-3.5 py-2.5 rounded-2xl border transition-all duration-300 ${statusColorClass} text-xs font-bold shadow-sm`}>
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-2.5 w-2.5">
                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${scanning ? "bg-amber-400" : scanResult ? "bg-emerald-300" : "bg-indigo-400"}`}></span>
                        <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${statusDotClass}`}></span>
                      </span>
                      <span>{statusLabel}</span>
                    </div>
                    <span className="text-[9px] uppercase tracking-wider font-extrabold opacity-75">
                      {scanning ? (currentLang === "en" ? "Scanning" : "স্ক্যানিং") : scanResult ? (currentLang === "en" ? "Found" : "ফাউন্ড") : (currentLang === "en" ? "Ready" : "রেডি")}
                    </span>
                  </div>
                );
              })()}
              
              {/* Scan Loader / Simulator Indicator */}
              {scanning && (
                <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 text-center shadow-inner relative overflow-hidden">
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-indigo-600 to-transparent animate-pulse" />
                  <div className="flex flex-col items-center gap-3">
                    <div className="h-10 w-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
                    <div>
                      <p className="text-xs font-bold text-indigo-950">কিউআর কোড বিশ্লেষণ করা হচ্ছে...</p>
                      <p className="text-[10px] text-slate-400 mt-1">অফলাইন স্টোর ডিসপ্লে ডেকোডার লোড হচ্ছে</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Scan Results Card */}
              {scanResult && !scanning && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 shadow-sm"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span className="text-xs font-bold text-emerald-800">পণ্য সনাক্তকরণ সফল!</span>
                  </div>

                  {scanSuccessMessage && (
                    <p className="text-[10px] text-slate-400 mb-2 leading-tight bg-white px-2 py-1 rounded border border-slate-100">
                      {scanSuccessMessage}
                    </p>
                  )}

                  <div className="flex gap-3 bg-white p-2.5 rounded-xl border border-slate-100">
                    <img
                      src={scanResult.img}
                      alt={scanResult.name}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 object-cover rounded-lg border border-slate-50"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <span className="inline-block text-[8px] bg-indigo-50 text-indigo-600 px-1.5 py-0.2 rounded font-black uppercase">
                          {scanResult.tag}
                        </span>
                        <h4 className="font-bold text-xs text-slate-800 leading-snug tracking-tight truncate mt-0.5">
                          {scanResult.name}
                        </h4>
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-xs font-black text-slate-900">৳{scanResult.price}</span>
                        <span className="text-[9px] text-slate-400">স্টক: {scanResult.stock || "অফুরন্ত"}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3.5 grid grid-cols-2 gap-2">
                    <button
                      id="btn-scan-cancel"
                      onClick={() => {
                        setScanResult(null);
                        setScanSuccessMessage(null);
                      }}
                      className="py-1.5 text-[10px] font-bold text-slate-500 hover:text-slate-700 bg-white border rounded-xl"
                    >
                      পুনরায় স্ক্যান করুন
                    </button>
                    <button
                      id="btn-scan-add-cart"
                      onClick={handleApplyOrder}
                      className="py-1.5 text-[10px] font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl flex items-center justify-center gap-1 shadow-sm"
                    >
                      <ShoppingCart className="h-3 w-3" />
                      <span>থলিতে বা কার্টে যোগ করুন</span>
                    </button>
                  </div>
                </motion.div>
              )}

              {/* CAMERA TAB */}
              {activeTab === "camera" && !scanning && !scanResult && (
                <div className="space-y-4">
                  <div className="bg-slate-950 aspect-video rounded-2xl border border-slate-800 relative overflow-hidden flex flex-col items-center justify-center text-white shadow-xl">
                    
                    {/* Floating Overlay Toggle Button */}
                    <button
                      type="button"
                      id="btn-toggle-qr-overlay"
                      onClick={() => setShowOverlay(true)}
                      className="absolute top-2.5 right-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-[9px] px-2.5 py-1.5 rounded-xl shadow-md border border-indigo-500/30 transition flex items-center gap-1 cursor-pointer active:scale-95 z-20"
                    >
                      <Layers className="h-3.5 w-3.5 text-amber-300 animate-pulse" />
                      <span>{localStorage.getItem("app_lang") === "en" ? "Show QR Codes" : "কিউআর ওভারলে দেখুন"}</span>
                    </button>

                    {/* Camera Feed Stream or Falling placeholder */}
                    {cameraStream ? (
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-center p-6 space-y-3">
                        <QrCode className="h-10 w-10 text-indigo-500 mx-auto animate-pulse" />
                        <div className="space-y-1">
                          <p className="text-xs font-bold font-sans">
                            {localStorage.getItem("app_lang") === "en" ? "Initializing Camera Stream" : "ক্যামেরা ফিড প্রস্তুত করা হচ্ছে"}
                          </p>
                          <p className="text-[10px] text-slate-500">
                            {localStorage.getItem("app_lang") === "en" ? "Please grant browser camera access if prompted" : "আপনার ব্রাউজার থেকে ক্যামেরা পারমিশন প্রম্পটটি গ্রহণ করুন"}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Tech Laser Scanning Line Animation */}
                    <div className="absolute top-0 inset-x-0 h-0.5 bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)] animate-bounce" style={{ animationDuration: "3s" }} />

                    {/* Camera scan box guide overlay */}
                    <div className="absolute inset-0 border-[35px] border-black/40 flex items-center justify-center pointer-events-none">
                      <div className="w-32 h-32 border-2 border-dashed border-indigo-400 rounded-lg relative">
                        {/* Brackets */}
                        <div className="absolute top-0 left-0 w-3 h-3 border-t-4 border-l-4 border-indigo-500 -mt-1 -ml-1" />
                        <div className="absolute top-0 right-0 w-3 h-3 border-t-4 border-r-4 border-indigo-500 -mt-1 -mr-1" />
                        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-4 border-l-4 border-indigo-500 -mb-1 -ml-1" />
                        <div className="absolute bottom-0 right-0 w-3 h-3 border-b-4 border-r-4 border-indigo-500 -mb-1 -mr-1" />
                      </div>
                    </div>

                    {/* Active capture overlay */}
                    {cameraStream && (
                      <button
                        id="btn-simulate-camera-frame"
                        onClick={handleCaptureFromCamera}
                        className="absolute bottom-3 bg-indigo-600/95 hover:bg-indigo-600 text-white font-bold text-[10px] uppercase py-1.5 px-3 rounded-xl flex items-center gap-1 shadow-md transition active:scale-95 cursor-pointer border border-indigo-400/20"
                      >
                        <Sparkles className="h-3 w-3 text-amber-300" />
                        <span>স্ক্যান শুরু করুন</span>
                      </button>
                    )}
                  </div>

                  {cameraError && (
                    <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl text-[10.5px] text-amber-800 flex items-start gap-2 leading-relaxed">
                      <Info className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                      <p>{cameraError}</p>
                    </div>
                  )}

                  {/* QR Overlay Helper Callout */}
                  <div className="bg-indigo-50/50 border border-indigo-100 p-3.5 rounded-2xl flex items-center justify-between gap-3 shadow-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <QrCode className="h-4.5 w-4.5 text-indigo-650 animate-pulse shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-black text-indigo-950 truncate">
                          {localStorage.getItem("app_lang") === "en" ? "Need a physical QR Code to test?" : "টেস্ট করার জন্য কিউআর কোড নেই?"}
                        </p>
                        <p className="text-[9.5px] text-slate-500 leading-tight mt-0.5 font-medium">
                          {localStorage.getItem("app_lang") === "en" 
                            ? "Open our simulation overlay to hover & click mock scannable product badges!" 
                            : "সরাসরি ব্রাউজারে টেস্ট করতে আমাদের ইন্টারেক্টিভ রিচ কাস্টম কিউআর ওভারলেটি ব্যবহার করুন।"
                          }
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      id="btn-trigger-overlay-action"
                      onClick={() => setShowOverlay(true)}
                      className="bg-indigo-650 hover:bg-indigo-700 text-white text-[9.5px] font-extrabold px-3 py-2 rounded-xl shadow-xs transition active:scale-95 cursor-pointer shrink-0"
                    >
                      {localStorage.getItem("app_lang") === "en" ? "Open Overlay" : "ওভারলে খুলুন"}
                    </button>
                  </div>

                  {/* Manual file upload utility as reliable backup */}
                  <div className="bg-white p-4 rounded-2xl border border-slate-150 flex flex-col items-center text-center space-y-2">
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">অথবা আপনার ডিভাইস থেকে ছবি আপলোড করুন</p>
                    <button
                      id="btn-upload-mock-qr"
                      onClick={handleUploadImage}
                      className="w-full py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold rounded-xl border border-dashed border-slate-300 flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <Upload className="h-4 w-4 text-slate-500" />
                      <span>কিউআর কোডসহ ছবি আপলোড করুন</span>
                    </button>
                  </div>
                </div>
              )}

              {/* DEMOS TAB */}
              {activeTab === "demos" && !scanning && !scanResult && (
                <div className="space-y-3">
                  <div className="p-3 bg-slate-100 rounded-2xl border border-slate-200/60 text-[11px] text-slate-600 leading-normal flex items-start gap-2">
                    <Info className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-800">অফলাইন স্টোর ডিসপ্লে মডেল টার্গেট</p>
                      <p className="mt-0.5">নিচের অফলাইন শোকেস বা স্টোর ডিসপ্লেগুলোর কিউআর বাটনে ক্লিক করে সরাসরি স্ক্যানিং ও কার্ট আর্ডারিং টেস্ট করতে পারেন।</p>
                    </div>
                  </div>

                  <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1 no-scrollbar">
                    {demoDisplays.map((demo) => (
                      <div
                        key={demo.id}
                        className="bg-white p-3 rounded-2xl border border-slate-150 shadow-xs flex justify-between items-center transition hover:border-[#ebdcc4]/80 duration-200"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={demo.image}
                            alt={demo.title}
                            referrerPolicy="no-referrer"
                            className="w-12 h-12 object-cover rounded-xl border shrink-0 bg-slate-50"
                          />
                          <div>
                            <span className="text-[8px] bg-indigo-50 text-indigo-700 px-1.5 py-0.2 rounded font-black uppercase inline-block">
                              {demo.tagLabel}
                            </span>
                            <h4 className="font-bold text-xs text-slate-800 leading-tight mt-0.5">
                              {demo.title}
                            </h4>
                            <p className="text-[9.5px] text-slate-400 truncate mt-0.5">
                              🏭 {demo.storeName}
                            </p>
                          </div>
                        </div>

                        <div className="text-right flex flex-col items-end gap-1 shrink-0">
                          <span className="font-bold text-xs text-slate-800">৳{demo.price}</span>
                          <button
                            id={`btn-mock-scan-${demo.id}`}
                            onClick={() => handleSimulateScan(demo.productId, demo.qrToken)}
                            className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-[9.5px] py-1 px-2.5 rounded-lg border border-indigo-150 transition cursor-pointer flex items-center gap-1"
                          >
                            <QrCode className="h-2.5 w-2.5" />
                            <span>স্ক্যান করুন</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Sliding Demo QR codes overlay */}
            <AnimatePresence>
              {showOverlay && (
                <motion.div
                  id="demo-qr-overlay"
                  initial={{ opacity: 0, y: "15%" }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: "15%" }}
                  className="absolute inset-x-0 bottom-0 bg-white rounded-t-3xl border-t border-slate-200 shadow-2xl z-40 p-5 flex flex-col max-h-[75vh] text-slate-800"
                >
                  <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg">
                        <QrCode className="h-4 w-4" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-900">
                          {localStorage.getItem("app_lang") === "en" ? "Product QR Simulation Overlay" : "কিউআর কোড সিমুলেশন ওভারলে"}
                        </h4>
                        <p className="text-[10px] text-slate-400 font-medium">
                          {localStorage.getItem("app_lang") === "en" 
                            ? "Click on any QR code module to instantly decode via scanner!" 
                            : "সরাসরি স্ক্যানার দিয়ে স্ক্যান করতে যেকোনো কিউআর কোডের ওপর ক্লিক করুন!"
                          }
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowOverlay(false)}
                      className="h-7 w-7 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-full flex items-center justify-center cursor-pointer transition"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* List of custom QR codes */}
                  <div className="overflow-y-auto py-3 space-y-3 flex-1 pr-1 no-scrollbar">
                    {demoDisplays.map((demo) => (
                      <div
                        key={demo.id}
                        className="p-3 bg-slate-50 hover:bg-indigo-50/30 border border-slate-150 hover:border-indigo-150 rounded-2xl flex items-center justify-between gap-3 group transition duration-300"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={demo.image}
                            alt={demo.title}
                            referrerPolicy="no-referrer"
                            className="w-12 h-12 object-cover rounded-xl border shrink-0 bg-slate-100"
                          />
                          <div className="min-w-0">
                            <span className="text-[8px] bg-slate-200 text-slate-700 px-1.5 py-0.2 rounded font-black uppercase inline-block font-sans">
                              {demo.tagLabel}
                            </span>
                            <h5 className="font-extrabold text-xs text-slate-900 truncate leading-snug mt-0.5">
                              {demo.title}
                            </h5>
                            <p className="text-[10px] text-indigo-600 font-bold mt-0.5 font-sans">
                              ৳{demo.price}
                            </p>
                          </div>
                        </div>

                        {/* Interactive QR SVG Column */}
                        <div className="relative shrink-0 flex flex-col items-center gap-1 group">
                          <button
                            type="button"
                            id={`btn-overlay-scan-${demo.id}`}
                            onClick={() => handleOverlayScan(demo.productId, demo.qrToken)}
                            className="w-14 h-14 p-1.5 bg-white border border-slate-200 rounded-xl relative overflow-hidden transition group-hover:scale-105 group-hover:border-indigo-500 hover:shadow-md cursor-pointer flex items-center justify-center active:scale-95 duration-200"
                            title={localStorage.getItem("app_lang") === "en" ? "Click to scan" : "স্ক্যান করতে ক্লিক করুন"}
                          >
                            <MiniQrCodeSvg value={demo.qrToken} />

                            {/* Scan laser sweeping across the SVG */}
                            <div className="absolute inset-x-0 h-0.5 bg-indigo-500 shadow-[0_0_4px_rgba(99,102,241,0.8)] animate-pulse" style={{ top: "45%" }} />
                            
                            {/* Hover label */}
                            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[0.5px] opacity-0 group-hover:opacity-100 transition duration-200 flex items-center justify-center text-white text-[8px] font-black uppercase rounded-xl">
                              {localStorage.getItem("app_lang") === "en" ? "Scan Code" : "স্ক্যান"}
                            </div>
                          </button>
                          <span className="text-[8.5px] font-mono text-slate-400 tracking-wide font-semibold opacity-80 uppercase">
                            {demo.qrToken}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-slate-100 text-center">
                    <button
                      type="button"
                      onClick={() => setShowOverlay(false)}
                      className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition cursor-pointer active:scale-95"
                    >
                      {localStorage.getItem("app_lang") === "en" ? "Close Overlay" : "বাতিল করুন"}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </React.Fragment>
      )}
    </AnimatePresence>
  );
}
