import React, { useState, useEffect } from "react";
import {
  ShoppingBag,
  Search,
  MapPin,
  Bell,
  Wallet,
  User,
  Sparkles,
  ChevronRight,
  Star,
  Plus,
  Minus,
  ShoppingCart,
  CheckCircle,
  X,
  PlusCircle,
  Car,
  Truck,
  Wrench,
  Compass,
  FileText,
  Clock,
  Check,
  Tag,
  AlertCircle,
  QrCode,
  Mic,
  MicOff
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Product, Category, SystemNotification, Order, CartItem, CarBooking, ParcelBooking, ServiceBooking } from "./types";

// Drawer Sub-Components
import AIChatDrawer from "./components/AIChatDrawer";
import WalletDrawer from "./components/WalletDrawer";
import NotificationDrawer from "./components/NotificationDrawer";
import LocationDrawer from "./components/LocationDrawer";
import ProfileDrawer from "./components/ProfileDrawer";
import QRScannerDrawer from "./components/QRScannerDrawer";
import ActiveTrackers from "./components/ActiveTrackers";
import MapTrackerModal from "./components/MapTrackerModal";

// Admin, Rider & Seller Sub-panels
import AdminPanel from "./components/AdminPanel";
import RiderPanel from "./components/RiderPanel";
import SellerPanel from "./components/SellerPanel";
import { translations } from "./utils/translations";
import Launchpad from "./components/Launchpad";
import AppSuiteSwitcher from "./components/AppSuiteSwitcher";

// Dynamic Theme Configuration mapped to Category IDs
const getCategoryTheme = (catId: string) => {
  switch (catId) {
    case "grocery":
      return {
        headerBg: "bg-[#f8f2e9] border-b border-[#ebdcc4]",
        activeTab: "bg-[#8c6239] text-white shadow-md shadow-[#8c6239]/20 scale-105",
        inactiveTab: "bg-[#faf6f0] border border-[#ebdcc4]/40 text-[#8c6239] hover:bg-[#8c6239]/10 shadow-xs",
        pillActiveText: "text-[#8c6239]",
        pillInactiveText: "text-[#8c6239]/60 hover:text-[#8c6239]",
        searchBg: "bg-[#eedec9]/40 focus:bg-white focus:ring-[#8c6239]/20",
        searchBorder: "focus:border-[#8c6239]",
        btnSearch: "bg-[#8c6239] hover:bg-[#734f2d]",
        primaryText: "text-[#8c6239]",
        iconColor: "text-[#8c6239]",
        badgeBg: "bg-[#ecdfcc] text-[#6d4c2b] border-[#d4be9f]"
      };
    case "food":
      return {
        headerBg: "bg-[#fef2f2] border-b border-[#fecaca]",
        activeTab: "bg-[#ef4444] text-white shadow-md shadow-[#ef4444]/20 scale-105",
        inactiveTab: "bg-white border border-[#fecaca]/40 text-[#ef4444] hover:bg-[#ef4444]/10 shadow-xs",
        pillActiveText: "text-[#ef4444]",
        pillInactiveText: "text-[#ef4444]/60 hover:text-[#ef4444]",
        searchBg: "bg-[#fee2e2]/40 focus:bg-white focus:ring-[#ef4444]/20",
        searchBorder: "focus:border-[#ef4444]",
        btnSearch: "bg-[#ef4444] hover:bg-[#dc2626]",
        primaryText: "text-[#ef4444]",
        iconColor: "text-[#ef4444]",
        badgeBg: "bg-[#fee2e2] text-[#991b1b] border-[#fca5a5]"
      };
    case "fashion":
      return {
        headerBg: "bg-[#f0f4f8] border-b border-[#cbd5e1]",
        activeTab: "bg-[#1e3a8a] text-white shadow-md shadow-[#1e3a8a]/20 scale-105",
        inactiveTab: "bg-white border border-[#cbd5e1]/40 text-[#1e3a8a] hover:bg-[#1e3a8a]/10 shadow-xs",
        pillActiveText: "text-[#1e3a8a]",
        pillInactiveText: "text-[#1e3a8a]/60 hover:text-[#1e3a8a]",
        searchBg: "bg-[#cbd5e1]/30 focus:bg-white focus:ring-[#1e3a8a]/20",
        searchBorder: "focus:border-[#1e3a8a]",
        btnSearch: "bg-[#1e3a8a] hover:bg-[#1d3557]",
        primaryText: "text-[#1e3a8a]",
        iconColor: "text-[#1e3a8a]",
        badgeBg: "bg-[#dbebff] text-[#1e3a8a] border-[#a3ceff]"
      };
    case "medicine":
      return {
        headerBg: "bg-[#f0f9ff] border-b border-[#bae6fd]",
        activeTab: "bg-[#0284c7] text-white shadow-md shadow-[#0284c7]/20 scale-105",
        inactiveTab: "bg-white border border-[#bae6fd]/40 text-[#0284c7] hover:bg-[#0284c7]/10 shadow-xs",
        pillActiveText: "text-[#0284c7]",
        pillInactiveText: "text-[#0284c7]/60 hover:text-[#0284c7]",
        searchBg: "bg-[#e0f2fe]/50 focus:bg-white focus:ring-[#0284c7]/20",
        searchBorder: "focus:border-[#0284c7]",
        btnSearch: "bg-[#0284c7] hover:bg-[#0369a1]",
        primaryText: "text-[#0284c7]",
        iconColor: "text-[#0284c7]",
        badgeBg: "bg-[#e0f2fe] text-[#0369a1] border-[#93c5fd]"
      };
    case "car":
      return {
        headerBg: "bg-[#fffbeb] border-b border-[#fef08a]",
        activeTab: "bg-[#d97706] text-white shadow-md shadow-[#d97706]/20 scale-105",
        inactiveTab: "bg-[#fffdf0] border border-[#fef08a]/40 text-[#a16207] hover:bg-[#d97706]/10 shadow-xs",
        pillActiveText: "text-[#b45309]",
        pillInactiveText: "text-[#a16207]/60 hover:text-[#a16207]",
        searchBg: "bg-[#fef9c3]/50 focus:bg-white focus:ring-[#d97706]/20",
        searchBorder: "focus:border-[#d97706]",
        btnSearch: "bg-[#d97706] hover:bg-[#b45309]",
        primaryText: "text-[#b45309]",
        iconColor: "text-[#ca8a04]",
        badgeBg: "bg-[#fef9c3] text-[#78350f] border-[#fde047]"
      };
    case "parcel":
      return {
        headerBg: "bg-[#fff9f1] border-b border-[#fcd34d]",
        activeTab: "bg-[#ea580c] text-white shadow-md shadow-[#ea580c]/20 scale-105",
        inactiveTab: "bg-[#fffbf6] border border-[#fcd34d]/40 text-[#ea580c] hover:bg-[#ea580c]/10 shadow-xs",
        pillActiveText: "text-[#ea580c]",
        pillInactiveText: "text-[#ea580c]/60 hover:text-[#ea580c]",
        searchBg: "bg-[#ffedd5]/50 focus:bg-white focus:ring-[#ea580c]/20",
        searchBorder: "focus:border-[#ea580c]",
        btnSearch: "bg-[#ea580c] hover:bg-[#c2410c]",
        primaryText: "text-[#ea580c]",
        iconColor: "text-[#ea580c]",
        badgeBg: "bg-[#ffedd5] text-[#7c2d12] border-[#fdba74]"
      };
    case "service":
      return {
        headerBg: "bg-gradient-to-r from-[#ffe8cc]/60 to-[#d1f5d6]/60 border-b border-[#b7dfc3]",
        activeTab: "bg-gradient-to-r from-[#ea580c] to-[#16a34a] text-white shadow-md shadow-emerald-600/10 scale-105",
        inactiveTab: "bg-white border border-[#b7dfc3] text-emerald-800 hover:bg-emerald-50/20 shadow-xs",
        pillActiveText: "text-emerald-800",
        pillInactiveText: "text-slate-500 hover:text-emerald-800",
        searchBg: "bg-gradient-to-r from-[#ffe8cc]/30 to-[#d1f5d6]/30 focus:bg-white focus:ring-emerald-600/20",
        searchBorder: "focus:border-emerald-600",
        btnSearch: "bg-gradient-to-r from-[#ea580c] to-[#16a34a] hover:opacity-95",
        primaryText: "text-emerald-800",
        iconColor: "text-emerald-600",
        badgeBg: "bg-emerald-50 text-emerald-800 border-emerald-200"
      };
    default:
      return {
        headerBg: "bg-white border-b border-slate-100",
        activeTab: "bg-indigo-600 text-white shadow-md shadow-indigo-100 scale-105",
        inactiveTab: "bg-slate-50 border border-slate-100 hover:border-slate-200 text-slate-700 hover:bg-slate-100 shadow-sm",
        pillActiveText: "text-indigo-600",
        pillInactiveText: "text-slate-500 group-hover:text-slate-800",
        searchBg: "bg-slate-100 focus:bg-white focus:ring-indigo-100/40",
        searchBorder: "focus:border-indigo-500",
        btnSearch: "bg-indigo-600 hover:bg-indigo-555",
        primaryText: "text-indigo-600",
        iconColor: "text-indigo-600",
        badgeBg: "bg-indigo-50/70 text-indigo-750 border-indigo-100/30"
      };
  }
};

const SkeletonProductCard = () => (
  <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-4 animate-pulse flex flex-col justify-between h-72">
    <div>
      <div className="w-full h-32 bg-slate-100 rounded-2xl mb-3" />
      <div className="h-4 bg-slate-200 rounded-md w-3/4 mb-2 animate-pulse" />
      <div className="h-3 bg-slate-100 rounded-md w-1/2 mb-2 animate-pulse" />
      <div className="h-3 bg-slate-100 rounded-md w-2/3 animate-pulse" />
    </div>
    <div className="h-8 bg-slate-200 rounded-xl w-full mt-4 animate-pulse" />
  </div>
);

const SkeletonListCard = () => (
  <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-4 animate-pulse flex gap-4 h-32 w-full">
    <div className="w-24 h-24 bg-slate-100 rounded-2xl shrink-0 animate-pulse" />
    <div className="flex-1 flex flex-col justify-between">
      <div>
        <div className="h-4 bg-slate-200 rounded-md w-1/2 mb-2 animate-pulse" />
        <div className="h-3 bg-slate-100 rounded-md w-full mb-1 animate-pulse" />
        <div className="h-3 bg-slate-100 rounded-md w-2/3 animate-pulse" />
      </div>
      <div className="w-20 h-6 bg-slate-250 rounded-xl self-end mt-2 animate-pulse" />
    </div>
  </div>
);

export default function App() {
  // Global App States
  const [categories, setCategories] = useState<Category[]>([]);
  const [allProducts, setAllProducts] = useState<Record<string, Product[]>>({});
  const [wallet, setWallet] = useState<{ balance: number; transactions: any[] }>({ balance: 0, transactions: [] });
  const [notifications, setNotifications] = useState<SystemNotification[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [carBookings, setCarBookings] = useState<CarBooking[]>([]);
  const [parcelBookings, setParcelBookings] = useState<ParcelBooking[]>([]);
  const [serviceBookings, setServiceBookings] = useState<ServiceBooking[]>([]);

  // Selection & UI States
  const [activeCategory, setActiveCategory] = useState("grocery");
  const [isCategoryLoading, setIsCategoryLoading] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState("হাউজ ৪, রোড ৫, গুলশান-২, ঢাকা-১২১২");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);

  // Drawer Toggles
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  const[isWalletOpen, setIsWalletOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isQRScannerOpen, setIsQRScannerOpen] = useState(false);

  // Language Setup State (Bilingual: bn and en)
  const [appLang, setAppLang] = useState<"bn" | "en">(() => {
    const saved = localStorage.getItem("app_lang");
    return (saved === "en" || saved === "bn") ? saved : "bn";
  });

  const changeLanguage = (newLang: "bn" | "en") => {
    setAppLang(newLang);
    localStorage.setItem("app_lang", newLang);
  };

  // Voice Search / Speech Recognition State
  const [isVoiceListening, setIsVoiceListening] = useState(false);
  const [voiceNotification, setVoiceNotification] = useState<{ message: string; type: "info" | "success" | "error" } | null>(null);

  const toggleVoiceSearch = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceNotification({
        message: translations[appLang].voiceError,
        type: "error"
      });
      setTimeout(() => setVoiceNotification(null), 4000);
      return;
    }

    if (isVoiceListening) {
      setIsVoiceListening(false);
      // Attempt to stop all speech recognition instances
      try {
        const tempRec = new SpeechRecognition();
        tempRec.stop();
      } catch (e) {}
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.lang = appLang === "bn" ? "bn-BD" : "en-US";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsVoiceListening(true);
        setVoiceNotification({
          message: translations[appLang].voiceListening,
          type: "info"
        });
      };

      recognition.onerror = (event: any) => {
        console.warn("Speech Recognition Error", event);
        setIsVoiceListening(false);
        // Provide user-friendly instructions or a simulated success option to keep it polished in sandboxed environments
        setVoiceNotification({
          message: translations[appLang].voiceError,
          type: "error"
        });
        setTimeout(() => setVoiceNotification(null), 4000);
      };

      recognition.onend = () => {
        setIsVoiceListening(false);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setSearchQuery(transcript);
          setShowSearchResults(true);
          setVoiceNotification({
            message: `${translations[appLang].voiceSuccess} "${transcript}"`,
            type: "success"
          });
          setTimeout(() => setVoiceNotification(null), 3000);
        } else {
          setVoiceNotification({
            message: translations[appLang].voiceNoSpeech,
            type: "error"
          });
          setTimeout(() => setVoiceNotification(null), 3000);
        }
      };

      recognition.start();
    } catch (e) {
      console.error(e);
      setVoiceNotification({
        message: translations[appLang].voiceError,
        type: "error"
      });
      setTimeout(() => setVoiceNotification(null), 4000);
    }
  };

  // Map Tracking States
  const [isMapModalOpen, setIsMapModalOpen] = useState(false);
  const [mapTrackerType, setMapTrackerType] = useState<"order" | "car" | "parcel" | "service">("order");
  const [activeMapData, setActiveMapData] = useState<any>(null);

  // Cart State (Multiple products across Grocery, Food, Fashion, Medicine)
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("wallet"); // 'wallet' or 'cash'
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);

  // Car Booking specific Form States
  const [selectedCar, setSelectedCar] = useState<Product | null>(null);
  const [pickupCity, setPickupCity] = useState("গুলশান-২, ঢাকা");
  const [destCity, setDestCity] = useState("উত্তরা সেক্টর ৭, ঢাকা");
  const [durationHours, setDurationHours] = useState(3);
  const [bookingTime, setBookingTime] = useState("আজ বিকাল ৫:০০ ঘটিকায়");
  const [carActionSuccess, setCarActionSuccess] = useState<string | null>(null);

  // Parcel specific Form States
  const [senderName, setSenderName] = useState("মোঃ হৃদয় মিয়া");
  const [senderPhone, setSenderPhone] = useState("+৮৮০১৭১২-৩৪৫৬৭৮");
  const [senderAddress, setSenderAddress] = useState("হাউজ ৪, রোড ৫, গুলশান-২, ঢাকা-১২১২");
  const [recipientName, setRecipientName] = useState("সায়েদ চৌধুরী");
  const [recipientPhone, setRecipientPhone] = useState("+৮৮০১৭১২-৪৪৫৫৬৬");
  const [recipientAddress, setRecipientAddress] = useState("রোড ১০, বনানী, ঢাকা");
  const [parcelWeight, setParcelWeight] = useState(1); // in kg
  const [packageType, setPackageType] = useState("ডকুমেন্ট"); // ডকুমেন্ট, সাধারণ কার্টন, খাবার, কাচের জিনিস
  const [parcelActionSuccess, setParcelActionSuccess] = useState<string | null>(null);

  // Home Service specific Form States
  const [selectedService, setSelectedService] = useState<Product | null>(null);
  const [serviceDate, setServiceDate] = useState("২০২৬-০৫-২৫");
  const [serviceTimeSlot, setServiceTimeSlot] = useState("সকাল ৯:০০ - দুপুর ১২:০০");
  const [serviceAddress, setServiceAddress] = useState("হাউজ ৪, রোড ৫, গুলশান-২, ঢাকা-১২১২");
  const [serviceActionSuccess, setServiceActionSuccess] = useState<string | null>(null);

  // Prescription Upload specific to Pharmacy
  const [rxFile, setRxFile] = useState<File | null>(null);
  const [rxUploaded, setRxUploaded] = useState(false);

  // Promo Slide Offer Display state
  const [currentOfferIndex, setCurrentOfferIndex] = useState(0);

  // ======================== ADMIN, RIDER & SELLER CONTROL STATES & HANDLERS ========================
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigateToPath = (path: string) => {
    window.history.pushState({}, "", path);
    setCurrentPath(path);
  };

  const currentRole = 
    currentPath === "/admin" ? "admin" :
    currentPath === "/rider" ? "rider" :
    currentPath === "/seller" ? "seller" :
    "customer";

  const setCurrentRole = (role: "customer" | "admin" | "rider" | "seller") => {
    const path = role === "customer" ? "/customer" : `/${role}`;
    navigateToPath(path);
  };
  const [sellerCategory, setSellerCategory] = useState<string>("grocery");
  const [adminSuccess, setAdminSuccess] = useState<string | null>(null);
  const [sellerSuccess, setSellerSuccess] = useState<string | null>(null);

  // Admin update order/booking status
  const handleUpdateStatus = async (id: string, type: string, status: string, options: any = {}) => {
    try {
      const res = await fetch("/api/superapp/admin/order/update-status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, type, status, ...options })
      });
      if (res.ok) {
        await fetchData();
        setAdminSuccess("স্ট্যাটাস সফলভাবে আপডেট করা হয়েছে!");
        setTimeout(() => setAdminSuccess(null), 3000);
      }
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  // Admin Add Product to catalog
  const handleAddProduct = async (category: string, productData: any) => {
    try {
      const res = await fetch("/api/superapp/admin/product/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, ...productData })
      });
      if (res.ok) {
        await fetchData();
        setAdminSuccess("নতুন পণ্যটি ক্যাটালগে যুক্ত করা হয়েছে!");
        setTimeout(() => setAdminSuccess(null), 3000);
        return true;
      }
    } catch (err) {
      console.error("Error adding product:", err);
    }
    return false;
  };

  // Admin Delete Product
  const handleDeleteProduct = async (category: string, productId: string) => {
    try {
      const res = await fetch("/api/superapp/admin/product/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, productId })
      });
      if (res.ok) {
        await fetchData();
        setAdminSuccess("পণ্যটি ক্যাটালগ থেকে মুছে ফেলা হয়েছে!");
        setTimeout(() => setAdminSuccess(null), 3000);
      }
    } catch (err) {
      console.error("Error deleting product:", err);
    }
  };

  // Admin Adjust Wallet Balance
  const handleAdjustWallet = async (amount: number, reason: string) => {
    try {
      const res = await fetch("/api/superapp/admin/wallet/adjust", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, reason })
      });
      if (res.ok) {
        await fetchData();
        setAdminSuccess("ব্যবহারকারীর ওয়ালেটে সমন্বয় সম্পূর্ণ!");
        setTimeout(() => setAdminSuccess(null), 3000);
      }
    } catch (err) {
      console.error("Error adjusting wallet:", err);
    }
  };

  // Seller update product details
  const handleUpdateSellerProduct = async (category: string, productId: string, price: number, stock: number) => {
    try {
      const res = await fetch("/api/superapp/seller/product/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, productId, price, stock })
      });
      if (res.ok) {
        await fetchData();
        setSellerSuccess("পণ্যের মূল্য ও স্টক সফলভাবে আপডেট করা হয়েছে!");
        setTimeout(() => setSellerSuccess(null), 3000);
      }
    } catch (err) {
      console.error("Error updating seller product:", err);
    }
  };

  // Auto slide promo offers every 4.5 seconds right to left
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentOfferIndex((prevIndex) => (prevIndex + 1) % 4);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Dynamic fetch for current category on click/change
  useEffect(() => {
    if (activeCategory === "parcel") return;

    let active = true;
    const fetchCategoryData = async () => {
      setIsCategoryLoading(true);
      try {
        const response = await fetch(`/api/superapp/category/${activeCategory}`);
        if (response.ok && active) {
          const resData = await response.json();
          setAllProducts((prev) => ({
            ...prev,
            [activeCategory]: resData.products
          }));
        }
      } catch (err) {
        console.error("Failed to load category products dynamically:", err);
      } finally {
        if (active) {
          setIsCategoryLoading(false);
        }
      }
    };

    fetchCategoryData();

    return () => {
      active = false;
    };
  }, [activeCategory]);

  // Load backend state on mount and poll for real-time order tracking updates
  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 4000);
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch("/api/superapp/data");
      if (response.ok) {
        const contentType = response.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
          const data = await response.json();
          setCategories(data.categories);
          setAllProducts(data.products);
          setWallet(data.wallet);
          setNotifications(data.notifications);
          setOrders(data.orders);
          setCarBookings(data.carBookings);
          setParcelBookings(data.parcelBookings);
          setServiceBookings(data.serviceBookings);
        } else {
          console.warn("Expected JSON from backend but received non-JSON header:", contentType);
        }
      }
    } catch (err) {
      console.error("Failed to load initial super-app state:", err);
    }
  };

  // 1. Deposition top up API handler
  const handleDeposit = async (amount: number, method: string) => {
    try {
      const res = await fetch("/api/superapp/wallet/deposit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, method })
      });
      if (res.ok) {
        await fetchData();
        return true;
      }
    } catch (err) {
      console.error(err);
    }
    return false;
  };

  // 2. Add to Cart controller
  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const updateCartQuantity = (id: string, delta: number) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.product.id === id) {
            const nextQty = item.quantity + delta;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  const renderItemCartButton = (item: Product, type: string) => {
    const cartItem = cart.find((c) => c.product.id === item.id);
    if (cartItem) {
      return (
        <div className={type === "search" ? "flex items-center gap-1.5 mt-1 bg-indigo-50 rounded-lg p-0.5 border border-indigo-150" : "mt-4 flex items-center justify-between bg-indigo-50 rounded-xl p-1 border border-indigo-100"}>
          <button
            id={`btn-dec-${type}-${item.id}`}
            onClick={() => updateCartQuantity(item.id, -1)}
            className={type === "search" ? "h-5 w-5 bg-white text-indigo-700 hover:bg-indigo-100 rounded flex items-center justify-center font-bold transition active:scale-90 cursor-pointer text-xs shadow-xs" : "h-7 w-7 bg-white text-indigo-700 hover:bg-indigo-100 rounded-lg flex items-center justify-center font-bold transition active:scale-90 cursor-pointer text-sm shadow-xs"}
          >
            -
          </button>
          <span className={type === "search" ? "text-[10px] font-black text-indigo-950 px-1 font-display min-w-[14px] text-center" : "text-xs font-black text-indigo-950 px-2 min-w-8 text-center font-display"}>
            {cartItem.quantity} {type === "grocery" || type === "fashion" ? "পিস" : ""}
          </span>
          <button
            id={`btn-inc-${type}-${item.id}`}
            onClick={() => updateCartQuantity(item.id, 1)}
            className={type === "search" ? "h-5 w-5 bg-indigo-600 text-white hover:bg-indigo-505 rounded flex items-center justify-center font-bold transition active:scale-90 cursor-pointer text-xs shadow-xs" : "h-7 w-7 bg-indigo-600 text-white hover:bg-indigo-550 rounded-lg flex items-center justify-center font-bold transition active:scale-90 cursor-pointer text-sm shadow-xs"}
          >
            +
          </button>
        </div>
      );
    }

    if (type === "search") {
      return (
        <button
          id={`search-item-add-${item.id}`}
          onClick={() => addToCart(item)}
          className="bg-indigo-600 text-white rounded-lg p-1 hover:bg-indigo-550 cursor-pointer transition mt-1"
          title="কার্ট এ যুক্ত করুন"
        >
          <Plus className="h-3 w-3" />
        </button>
      );
    }

    if (type === "medicine") {
      return (
        <button
          id={`btn-add-med-${item.id}`}
          onClick={() => addToCart(item)}
          className="bg-indigo-600 text-white p-2.5 text-xs rounded-xl hover:bg-indigo-500 transition-colors w-8 h-8 flex items-center justify-center cursor-pointer"
        >
          <Plus className="h-4 w-4" />
        </button>
      );
    }

    return (
      <button
        id={`btn-add-${type}-${item.id}`}
        onClick={() => addToCart(item)}
        className={type === "food" ? "bg-indigo-600 hover:bg-indigo-550 text-white font-bold py-1.5 px-3.5 rounded-xl text-[10px] transition-all cursor-pointer shadow-sm" : "mt-4 bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-bold py-2 px-3 rounded-xl transition-all w-full text-center cursor-pointer shadow-sm"}
      >
        {type === "food" ? "অর্ডার যোগ করুন" : "থলিতে রাখুন"}
      </button>
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedPromo(false);
  };

  // Calculate totals
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const getGroceryItemsInCart = () => {
    return cart.filter(item => item.product.tag === "Grocery").length > 0;
  };
  const discount = appliedPromo && getGroceryItemsInCart() ? Math.round(subtotal * 0.2) : 0;
  const deliveryFee = subtotal > 0 ? 30 : 0; // Standard speed charge
  const totalCost = subtotal - discount + deliveryFee;

  // 3. Submit shopping order API handler
  const handleCheckout = async () => {
    if (cart.length === 0) return;

    try {
      const res = await fetch("/api/superapp/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart,
          totalAmount: totalCost,
          paymentMethod
        })
      });

      const data = await res.json();
      if (res.ok) {
        setCart([]);
        setAppliedPromo(false);
        setIsCartDrawerOpen(false);
        setOrderSuccess(`উৎসবমুখর কেনাকাটা সম্পন্ন! আপনার বাচার করা আইডি: ${data.order.id}। ২১ মিনিটে ডেলিভারি আসছে!`);
        await fetchData();
        setTimeout(() => setOrderSuccess(null), 8500);
      } else {
        alert(data.error || "অর্ডার প্রসেস ব্যর্থ হয়েছে।");
      }
    } catch (err) {
      alert("সংযোগ স্থাপন করতে ব্যর্থ হয়েছে। পুনরায় চেষ্টা করুন।");
    }
  };

  // 3b. Deliver Order Simulation trigger client handler
  const handleDeliverOrder = async (orderId: string) => {
    try {
      const res = await fetch("/api/superapp/order/deliver", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId })
      });
      if (res.ok) {
        await fetchData();
      } else {
        const errData = await res.json();
        alert(errData.error || "ডেলিভারি সফল করা অসম্ভব।");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // 3c. Rate Order and write feedback client handler
  const handleRateOrder = async (orderId: string, rating: number, feedback: string) => {
    const res = await fetch("/api/superapp/order/rate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId, rating, feedback })
    });
    if (res.ok) {
      await fetchData();
    } else {
      const errData = await res.json();
      throw new Error(errData.error || "রেটিং পাঠানো অসম্ভব।");
    }
  };

  // 4. Booking Car Ride handler
  const handleCarBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCar) return;

    // Hourly calculated price
    const cost = selectedCar.price * durationHours;

    try {
      const res = await fetch("/api/superapp/book-car", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          carId: selectedCar.id,
          carName: selectedCar.name,
          hours: durationHours,
          pickupAddress: pickupCity,
          destinationAddress: destCity,
          scheduleTime: bookingTime,
          cost
        })
      });

      const data = await res.json();
      if (res.ok) {
        setCarActionSuccess(`সাফল্যের সাথে এসি ক্যাব বুকিং সম্পূর্ণ! আইডি: ${data.booking.id}। ঢাকা মেট্রো-গ ১৪-৫৬৭৮ নির্ধারিত হয়েছে।`);
        setSelectedCar(null);
        await fetchData();
        setTimeout(() => setCarActionSuccess(null), 8000);
      } else {
        alert(data.error || "বুকিং অসম্ভব।");
      }
    } catch (err) {
      alert("সংযোগ ত্রুটি!");
    }
  };

  // 5. Booking Parcel Delivery handler
  const handleParcelSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // mock price
    const cost = 50 + (parcelWeight * 15);

    try {
      const res = await fetch("/api/superapp/book-parcel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pickupName: senderName,
          pickupPhone: senderPhone,
          pickupAddress: senderAddress,
          dropName: recipientName,
          dropPhone: recipientPhone,
          dropAddress: recipientAddress,
          weight: parcelWeight,
          cost,
          itemType: packageType
        })
      });

      const data = await res.json();
      if (res.ok) {
        setParcelActionSuccess(`পার্সেল অর্ডার সফল! ট্র্যাকিং আইডি: ${data.booking.id}। রাইডার রওনা হচ্ছেন।`);
        // reset form
        setRecipientName("");
        setRecipientPhone("");
        setRecipientAddress("");
        await fetchData();
        setTimeout(() => setParcelActionSuccess(null), 8000);
      } else {
        alert(data.error || "পার্সেল বুকিং প্রসেস ব্যর্থ হয়েছে।");
      }
    } catch (err) {
      alert("সংযোগ বিচ্ছিন্ন হয়েছে।");
    }
  };

  // 6. Booking Home Service Tech handler
  const handleServiceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService) return;

    // Visit standard fee
    const cost = selectedService.price;

    try {
      const res = await fetch("/api/superapp/book-service", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: selectedService.id,
          serviceName: selectedService.name,
          date: serviceDate,
          timeSlot: serviceTimeSlot,
          address: serviceAddress,
          cost
        })
      });

      const data = await res.json();
      if (res.ok) {
        setServiceActionSuccess(`সার্ভিস অ্যাপয়েন্টমেন্ট বুকড! হাসিবুর রহমান নির্ধারিত সময় অনুযায়ী আসবেন। বুকিং আইডি: ${data.booking.id}`);
        setSelectedService(null);
        await fetchData();
        setTimeout(() => setServiceActionSuccess(null), 8000);
      } else {
        alert(data.error || "সার্ভিসিং বুকিং করতে ভুল হয়েছে। ব্যালেন্স চেক করুন।");
      }
    } catch (err) {
      alert("সার্ভার সংযোগে ত্রুটি।");
    }
  };

  // 7. Prescription change selector
  const handleRxUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setRxFile(e.target.files[0]);
      setRxUploaded(true);
      const notifAlert = {
        id: `notif_rx_${Date.now()}`,
        title: "প্রেসক্রিপশন আপলোড সম্পন্ন 💊",
        body: `আপনার আপলোডকৃত প্রেসক্রিপশন '${e.target.files[0].name}' সফলভাবে আমাদের অভিজ্ঞ ফার্মাসিস্ট পার্স করছেন।`,
        time: "এইমাত্র",
        read: false
      };
      setNotifications((prev) => [notifAlert, ...prev]);
    }
  };

  // 8. Notifications helpers
  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };
  const handleClearNotifications = () => {
    setNotifications([]);
  };

  // 9. Search items globally
  const searchItems = () => {
    if (!searchQuery.trim()) return [];
    const results: any[] = [];
    Object.keys(allProducts).forEach((cat) => {
      allProducts[cat].forEach((p) => {
        if (
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.tag.toLowerCase().includes(searchQuery.toLowerCase())
        ) {
          results.push(p);
        }
      });
    });
    return results;
  };

  const filteredSearchResults = searchItems();
  const unreadCount = notifications.filter((n) => !n.read).length;

  const promoOffers = [
    {
      id: 1,
      badge: "প্রথম ধাপ • ১ম অর্ডার অফার 🛒",
      title: "গ্রোসারি কেনাকাটায় ২০% ছাড়! 🌽",
      desc: "EKOTA20 কোড ব্যবহার করে প্রথম অর্ডারে পান ২১ মিনিটে ডোরস্টেপ সুপারফাস্ট ফ্রি ডেলিভারি।",
      icon: "🥬"
    },
    {
      id: 2,
      badge: "দ্বিতীয় ধাপ • দুপুরের খাবার ধামাকা 🍲",
      title: "জিভে জল আনা রেস্টুরেন্ট খাবারে ২৫% ছাড়!",
      desc: "শহরের সেরা বিরিয়ানি, ফাস্টফুড ও ডেজার্ট অর্ডারে ফ্রি সুপারস্পিড ডেলিভারি নিন!",
      icon: "🍗"
    },
    {
      id: 3,
      badge: "তৃতীয় ধাপ • মেডিকেল ও ফার্মেসি কেয়ার 💊",
      title: "জরুরি প্রতিটি মেডিসিনে ১০% পকেট সেভ!",
      desc: "জীবনের প্রয়োজনীয় ওষুধ এবং ব্যক্তিগত প্রসাধন পণ্য অর্ডার করুন যেকোনো সময় ঘর বসেই।",
      icon: "🏥"
    },
    {
      id: 4,
      badge: "চতুর্থ ধাপ • ইনস্ট্যান্ট এক্সপ্রেস পার্সেল 🏍️",
      title: "যেকোনো জরুরি পার্সেল ডেলিভারি মাত্র ৫০ টাকা!",
      desc: "নিরাপদ ও নির্ভরযোগ্য রাইডারের মাধ্যমে গুলশান ও বনানীর যেকোনো কোণায় দ্রুত ডেলিভারি!",
      icon: "📦"
    }
  ];

  if (currentPath === "/") {
    return <Launchpad onSelectApp={navigateToPath} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-indigo-505 selection:text-white pb-24 md:pb-28">
      
      {currentRole === "admin" ? (
        <AdminPanel
          categories={categories}
          allProducts={allProducts}
          orders={orders}
          carBookings={carBookings}
          parcelBookings={parcelBookings}
          serviceBookings={serviceBookings}
          walletBalance={wallet.balance}
          onUpdateStatus={handleUpdateStatus}
          onAddProduct={handleAddProduct}
          onDeleteProduct={handleDeleteProduct}
          onAdjustWallet={handleAdjustWallet}
          adminSuccess={adminSuccess}
          appLang={appLang}
          changeLanguage={changeLanguage}
        />
      ) : currentRole === "rider" ? (
        <RiderPanel
          orders={orders}
          parcelBookings={parcelBookings}
          onUpdateStatus={handleUpdateStatus}
          userAddress={deliveryAddress}
          appLang={appLang}
          changeLanguage={changeLanguage}
        />
      ) : currentRole === "seller" ? (
        <SellerPanel
          categories={categories}
          allProducts={allProducts}
          orders={orders}
          onUpdateSellerProduct={handleUpdateSellerProduct}
          sellerSuccess={sellerSuccess}
          appLang={appLang}
          changeLanguage={changeLanguage}
        />
      ) : (
        <>
          {/* NEW SYSTEM UPPER NAVIGATION & PROMO SHEETS (Unified precisely in user's sequence) */}
      <header className={`sticky top-0 z-40 px-4 py-3 space-y-3 transition-colors duration-300 shadow-sm ${getCategoryTheme(activeCategory).headerBg}`}>
        {/* (1) Location Row (Top) with (2) Delivery time state inside it (Left), alongside Profile + Notification (Right) */}
        <div className="flex items-center justify-between gap-3">
          {/* Left Info: Location and Delivery Time Badge right under it */}
          <div className="flex-1 min-w-0 flex flex-col items-start gap-1">
            <button
              id="btn-trigger-location"
              onClick={() => setIsLocationOpen(true)}
              className="flex items-center gap-1.5 text-slate-800 hover:opacity-80 transition text-left cursor-pointer group"
            >
              <MapPin className={`h-4 w-4 shrink-0 transition-colors duration-300 ${getCategoryTheme(activeCategory).iconColor}`} />
              <span className={`text-xs font-black truncate transition-colors duration-300 ${getCategoryTheme(activeCategory).primaryText}`}>{deliveryAddress}</span>
            </button>
            
            {/* Delivery Time info badge right beneath Location */}
            <div className="flex items-center gap-1.5 text-[9.5px] text-orange-600 font-bold ml-1">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-450 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-orange-500"></span>
              </span>
              <span>{appLang === "bn" ? "⏱️ ২১ মিনিট দ্রুত ডেলিভারি" : "⏱️ 21 min Fast Delivery"}</span>
            </div>
          </div>

          {/* Right Info: Wallet, Notification, and User profile side-by-side */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Wallet Quick Access */}
            <button
              id="btn-trigger-wallet"
              onClick={() => setIsWalletOpen(true)}
              className={`flex items-center gap-1 font-bold px-2.5 py-1 rounded-xl text-[10px] transition border cursor-pointer shadow-xs transition-all duration-300 ${getCategoryTheme(activeCategory).badgeBg}`}
            >
              <Wallet className={`h-3 w-3 transition-colors duration-300 ${getCategoryTheme(activeCategory).iconColor}`} />
              <span>৳{appLang === "bn" ? wallet.balance.toLocaleString("bn-BD") : wallet.balance.toLocaleString("en-US")}</span>
            </button>

             {/* QR Scanner */}
            <button
              id="btn-trigger-qr"
              onClick={() => setIsQRScannerOpen(true)}
              className="p-1.5 bg-white/60 hover:bg-white/90 rounded-xl border border-slate-200/40 text-slate-500 transition cursor-pointer shadow-xs flex items-center justify-center gap-1"
              title="কিউআর স্ক্যানার"
            >
              <QrCode className={`h-4 w-4 transition-colors duration-300 ${getCategoryTheme(activeCategory).iconColor}`} />
            </button>

            {/* Notification alert */}
            <button
              id="btn-trigger-notification"
              onClick={() => setIsNotificationOpen(true)}
              className="p-1.5 bg-white/60 hover:bg-white/90 rounded-xl border border-slate-200/40 text-slate-500 relative transition cursor-pointer shadow-xs"
            >
              <Bell className={`h-4 w-4 transition-colors duration-300 ${getCategoryTheme(activeCategory).iconColor}`} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white font-bold rounded-full h-3.5 min-w-[14px] flex items-center justify-center text-[8px] px-1 animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Profile */}
            <button
              id="btn-trigger-profile"
              onClick={() => setIsProfileOpen(true)}
              className="p-1.5 bg-white/60 hover:bg-white/90 rounded-xl border border-slate-200/40 text-slate-600 transition flex items-center justify-center cursor-pointer shadow-xs"
              title="প্রোফাইল খাতা"
            >
              <User className={`h-4 w-4 transition-colors duration-300 ${getCategoryTheme(activeCategory).iconColor}`} />
            </button>
          </div>
        </div>

        {/* (3) Search Bar (Directly underneath top Location/Profile row) */}
        <div className="relative">
          {/* Voice Search Notification bubble */}
          <AnimatePresence>
            {voiceNotification && (
              <motion.div
                id="voice-toast-indicator"
                initial={{ opacity: 0, y: -8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.95 }}
                className={`absolute left-0 right-0 -top-12 z-50 p-2 rounded-xl text-center text-xs font-bold shadow-md border flex items-center justify-between px-3 gap-2 ${
                  voiceNotification.type === "success"
                    ? "bg-emerald-50 border-emerald-100 text-emerald-950"
                    : voiceNotification.type === "error"
                    ? "bg-amber-50 border-amber-200 text-amber-950"
                    : "bg-indigo-600 text-white border-indigo-600 shadow-indigo-100"
                }`}
                style={{
                  backgroundColor: voiceNotification.type === "success" ? "#ecfdf5" : voiceNotification.type === "error" ? "#fffbeb" : "#4f46e5"
                }}
              >
                <div className="flex items-center gap-2 text-[10.5px]">
                  <span className="relative flex h-2 w-2">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${voiceNotification.type === "success" ? "bg-emerald-400" : voiceNotification.type === "error" ? "bg-amber-400" : "bg-white"}`}></span>
                    <span className={`relative inline-flex rounded-full h-2 w-2 ${voiceNotification.type === "success" ? "bg-emerald-500" : voiceNotification.type === "error" ? "bg-amber-500" : "bg-white"}`}></span>
                  </span>
                  <span>{voiceNotification.message}</span>
                </div>
                
                {/* Simulated fallback trigger to allow testing voice commands in standard desktop environments where speech API or Iframe is restricted */}
                {voiceNotification.type === "info" && (
                  <button
                    type="button"
                    onClick={() => {
                      const samplePhrases = ["কাচ্চি বিরিয়ানি", "মিনিকেট চাল", "নাপা এক্সট্রা", "শাড়ি"];
                      const randomPhrase = samplePhrases[Math.floor(Math.random() * samplePhrases.length)];
                      setSearchQuery(randomPhrase);
                      setShowSearchResults(true);
                      setIsVoiceListening(false);
                      setVoiceNotification({
                        message: `${translations[appLang].voiceSuccess} "${randomPhrase}" (Simulated)`,
                        type: "success"
                      });
                      setTimeout(() => setVoiceNotification(null), 3000);
                    }}
                    className="text-[9px] bg-white/20 hover:bg-white/30 text-white px-2 py-0.5 rounded-lg border border-white/20 transition cursor-pointer"
                    style={{
                      color: "#ffffff",
                      borderColor: "rgba(255,255,255,0.4)"
                    }}
                  >
                    {appLang === "bn" ? "সিমুলেট করুন 🎙️" : "Simulate 🎙️"}
                  </button>
                )}

                {voiceNotification.type === "error" && (
                  <button
                    type="button"
                    onClick={() => {
                      const fallbackPhrases = ["কাচ্চি বিরিয়ানি", "মিনিকেট চাল", "নাপা এক্সট্রা"];
                      const phrase = fallbackPhrases[Math.floor(Math.random() * fallbackPhrases.length)];
                      setSearchQuery(phrase);
                      setShowSearchResults(true);
                      setVoiceNotification({
                        message: `${translations[appLang].voiceSuccess} "${phrase}" (Simulation Mode)`,
                        type: "success"
                      });
                      setTimeout(() => setVoiceNotification(null), 3000);
                    }}
                    className="text-[9px] bg-amber-105 hover:bg-amber-200 text-amber-900 font-extrabold px-2 py-0.5 rounded-lg border border-amber-300 transition cursor-pointer shrink-0"
                    style={{
                      backgroundColor: "#fef3c7",
                      borderColor: "#f59e0b"
                    }}
                  >
                    {appLang === "bn" ? "সিমুলেশন ট্রাই করুন" : "Try Simulation"}
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <input
            id="input-global-search"
            type="text"
            placeholder={translations[appLang].searchPlaceholder}
            value={searchQuery}
            onChange={(e) => {
               setSearchQuery(e.target.value);
               setShowSearchResults(e.target.value.trim() !== "");
            }}
            className={`w-full border-transparent focus:bg-white focus:ring-4 rounded-2xl py-2.5 pl-10 pr-[148px] text-xs shadow-inner transition-all focus:outline-none placeholder-slate-400 ${getCategoryTheme(activeCategory).searchBg} ${getCategoryTheme(activeCategory).searchBorder}`}
          />
          <Search className={`absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 transition-colors duration-300 ${getCategoryTheme(activeCategory).iconColor}`} />
          
          {/* Voice Command Button */}
          <button
            id="btn-voice-search"
            type="button"
            onClick={toggleVoiceSearch}
            className={`absolute right-[82px] top-1/2 -translate-y-1/2 p-2 rounded-xl transition-all cursor-pointer flex items-center justify-center ${
              isVoiceListening
                ? "bg-red-500 text-white animate-pulse shadow-md shadow-red-200"
                : "bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800"
            }`}
            title={translations[appLang].voiceSearchReady}
          >
            {isVoiceListening ? (
              <Mic className="h-3.5 w-3.5 text-white" />
            ) : (
              <Mic className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            id="btn-search-ai"
            onClick={() => setIsAIChatOpen(true)}
            className={`absolute right-2 top-1/2 -translate-y-1/2 text-white text-[9.5px] font-bold py-1.5 px-2.5 rounded-xl flex items-center gap-1 shadow-md transition-all cursor-pointer ${getCategoryTheme(activeCategory).btnSearch}`}
          >
            <Sparkles className="h-3 w-3 animate-pulse" />
            <span>এআই চ্যাট</span>
          </button>

          {/* Global Search output floating card */}
          <AnimatePresence>
            {showSearchResults && (
              <motion.div
                id="search-results-floating"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute left-0 right-0 mt-2 bg-white rounded-2xl border border-slate-200 shadow-xl z-50 max-h-[350px] overflow-y-auto p-4 space-y-3 no-scrollbar"
              >
                <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">অনুসন্ধান ফলাফল ({filteredSearchResults.length})</span>
                  <button
                    id="btn-close-search"
                    onClick={() => {
                      setSearchQuery("");
                      setShowSearchResults(false);
                    }}
                    className="text-[10px] text-red-500 font-bold hover:underline"
                  >
                    ক্লিন করুন
                  </button>
                </div>

                {filteredSearchResults.length === 0 ? (
                  <div className="py-6 text-center text-xs text-slate-400">
                    কোনো মিল পাওয়া যায়নি। দয়া করে বাংলায় অন্য কিছু লিখুন বা "স্মার্ট এআই চ্যাট" বাটন চাপুন।
                  </div>
                ) : (
                  <div className="space-y-2">
                    {filteredSearchResults.map((prod: Product) => (
                      <div
                        key={prod.id}
                        className="p-2.5 rounded-xl hover:bg-slate-50 border border-slate-50 flex items-center justify-between transition gap-2"
                      >
                        <div className="flex items-center gap-3">
                           <img
                            src={prod.img}
                            alt={prod.name}
                            referrerPolicy="no-referrer"
                            className="h-10 w-10 object-cover rounded-lg shrink-0 border"
                          />
                          <div>
                            <h4 className="font-bold text-xs text-slate-800">{prod.name}</h4>
                            <span className="inline-block mt-1 text-[9px] bg-slate-100 text-slate-600 px-2 py-0.2 rounded-full font-bold">
                              {prod.tag}
                            </span>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="font-bold text-xs text-slate-950">৳{prod.price}</p>
                          {prod.tag === "Rental Car" || prod.tag === "Home Service" ? (
                            <button
                              id={`search-item-action-${prod.id}`}
                              onClick={() => {
                                setActiveCategory(prod.tag === "Rental Car" ? "car" : "service");
                                if (prod.tag === "Rental Car") setSelectedCar(prod);
                                else setSelectedService(prod);
                                setSearchQuery("");
                                setShowSearchResults(false);
                              }}
                              className="text-[10px] text-indigo-600 hover:text-indigo-505 font-bold tracking-tight hover:underline bg-transparent"
                            >
                              বুকিং করুন
                            </button>
                          ) : (
                            renderItemCartButton(prod, "search")
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* (4) ALL CATEGORY SERVICE ICONS (Directly underneath Search bar) */}
        <nav className="flex flex-col gap-1.5 pt-1">
          <div id="category-scroller" className="flex items-center gap-4 overflow-x-auto pb-1.5 no-scrollbar scroll-smooth">
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              const catTheme = getCategoryTheme(cat.id);
              return (
                <button
                  key={cat.id}
                  id={`cat-rail-${cat.id}`}
                  onClick={() => {
                    setActiveCategory(cat.id);
                  }}
                  className="flex flex-col items-center gap-1.5 group cursor-pointer shrink-0 transition-all duration-200"
                >
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-xl transition-all duration-300 ${
                    active
                      ? catTheme.activeTab
                      : catTheme.inactiveTab
                  }`}>
                    {cat.icon}
                  </div>
                  <span className={`text-[10px] font-bold tracking-tight transition-colors duration-300 ${
                    active ? catTheme.pillActiveText : "text-[#1e293b]/60 group-hover:text-[#1e293b]"
                  }`}>
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* (5) 4-STAGE PROMO DISPLAY SIDESHOW (Runs Right to Left automatically and manual drop list indicator dots) */}
      <div className="relative overflow-hidden bg-indigo-950 text-white rounded-3xl p-5 shadow-inner min-h-[135px] flex flex-col justify-between mt-4 mx-4 border border-indigo-900 shadow-xl shadow-indigo-950/10">
        {/* Creative ambient glow */}
        <div className="absolute top-0 right-0 bottom-0 left-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.25),transparent)] pointer-events-none" />
        
        <AnimatePresence mode="wait">
          <motion.div
            key={currentOfferIndex}
            initial={{ x: 120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -120, opacity: 0 }}
            transition={{ type: "spring", stiffness: 170, damping: 18 }}
            className="relative z-10 flex items-start justify-between gap-4"
          >
            <div className="max-w-[85%]">
              <span className="text-[9px] uppercase font-black tracking-widest text-amber-300 bg-amber-500/10 border border-amber-300/20 px-2.5 py-1 rounded-md inline-block">
                {promoOffers[currentOfferIndex].badge}
              </span>
              <h2 className="text-sm md:text-base font-display font-black mt-2.5 leading-tight tracking-tight text-white">
                {promoOffers[currentOfferIndex].title}
              </h2>
              <p className="text-[10.5px] text-slate-300 mt-1.5 leading-relaxed font-medium">
                {promoOffers[currentOfferIndex].desc}
              </p>
            </div>
            <div className="text-3xl shrink-0 opacity-20 select-none pb-1">
              {promoOffers[currentOfferIndex].icon}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* 4 Steps Indicator Panel */}
        <div className="flex items-center gap-1.5 mt-3.5 z-10 relative">
          {promoOffers.map((_, i) => (
            <button
              key={i}
              id={`btn-offer-indicator-${i}`}
              onClick={() => setCurrentOfferIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                currentOfferIndex === i ? "w-6 bg-indigo-400" : "w-1.5 bg-white/20 hover:bg-white/40"
              }`}
              title={`ধাপ ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* 4. ACTIVE REAL-TIME STATUS TRACKERS */}
      <ActiveTrackers
        orders={orders}
        carBookings={carBookings}
        parcelBookings={parcelBookings}
        serviceBookings={serviceBookings}
        onOpenProfile={() => setIsProfileOpen(true)}
        onDeliverOrder={handleDeliverOrder}
        onSelectTracker={(type, data) => {
          setMapTrackerType(type);
          setActiveMapData(data);
          setIsMapModalOpen(true);
        }}
      />

      {/* ACTION BLOCK ALERTS (CAR/PARCEL/SERVICE BOOK SUCCESS) */}
      <div className="px-4 mt-3">
        {carActionSuccess && (
          <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-800 text-xs font-medium space-y-1 mb-2">
            <p>🎉 {carActionSuccess}</p>
          </div>
        )}
        {parcelActionSuccess && (
          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-800 text-xs font-medium space-y-1 mb-2">
            <p>🎉 {parcelActionSuccess}</p>
          </div>
        )}
        {serviceActionSuccess && (
          <div className="p-3 bg-purple-50 rounded-xl border border-purple-200 text-purple-800 text-xs font-medium space-y-1 mb-2">
            <p>🎉 {serviceActionSuccess}</p>
          </div>
        )}
        {orderSuccess && (
          <div className="p-3 bg-blue-50 rounded-xl border border-blue-200 text-blue-800 text-xs font-medium space-y-1 mb-2">
            <p>🎉 {orderSuccess}</p>
          </div>
        )}
      </div>

      {/* 6. DYNAMIC SYSTEM MAIN PANEL */}
      <main className="flex-1 px-4">
        
        {/* GROCERY CATEGORY 🛒 */}
        {activeCategory === "grocery" && (
          <div className="space-y-5">
            <div>
              <h2 className="text-base font-bold text-slate-900">🌽 টাটকা গ্রোসারী বাজার</h2>
              <p className="text-xs text-slate-500">খাঁটি তেল, মসলা, চাল, ও দৈনিক পচনশীল তাজা সবজি</p>
            </div>

            {isCategoryLoading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                <SkeletonProductCard />
                <SkeletonProductCard />
                <SkeletonProductCard />
                <SkeletonProductCard />
              </div>
            ) : (
              allProducts.grocery && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {allProducts.grocery.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-3xl border border-slate-100 shadow-sm p-3.5 flex flex-col justify-between hover:border-slate-200 transition-all duration-300"
                    >
                      <div className="relative w-full h-32 rounded-2xl overflow-hidden mb-3">
                        <img
                          src={item.img}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-2 right-2 bg-slate-900/85 text-white text-[10px] font-bold px-2 py-0.5 rounded-lg">
                          ৳{item.price}
                        </span>
                      </div>

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-[10px] font-semibold text-indigo-600 uppercase tracking-wider">{item.unit}</p>
                          <h4 className="font-bold text-xs text-slate-800 truncate mt-0.5">{item.name}</h4>
                          <p className="text-[10px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">{item.desc}</p>
                        </div>

                        {renderItemCartButton(item, "grocery")}
                      </div>
                    </div>
                  ))}
                </div>
              )
            )}
          </div>
        )}

        {/* FOOD CATEGORY 🍲 */}
        {activeCategory === "food" && (
          <div className="space-y-5">
            <div>
              <h2 className="text-base font-bold text-slate-900">🍲 সুস্বাদু খাবার জোন</h2>
              <p className="text-xs text-slate-500">শহরের নামকরা বাবুর্চির বিরিয়ানি, ফাস্টফুড ও ডেজার্ট</p>
            </div>

            {isCategoryLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SkeletonListCard />
                <SkeletonListCard />
                <SkeletonListCard />
                <SkeletonListCard />
              </div>
            ) : (
              allProducts.food && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {allProducts.food.map((food) => (
                    <div
                      key={food.id}
                      className="bg-white rounded-3xl border border-slate-100 shadow-sm p-3.5 flex gap-4 hover:border-slate-200 transition-all duration-300"
                    >
                      <img
                        src={food.img}
                        alt={food.name}
                        referrerPolicy="no-referrer"
                        className="w-24 h-24 object-cover rounded-2xl shrink-0 border border-slate-50"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-1">
                            <h4 className="font-bold text-xs text-slate-800 leading-snug truncate">{food.name}</h4>
                            <span className="text-[10px] bg-indigo-50 text-indigo-600 font-bold px-2 py-0.5 rounded-lg shrink-0">
                              ৳{food.price}
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-400 mt-1 leading-relaxed line-clamp-2">{food.desc}</p>
                        </div>

                        <div className="flex items-center justify-between mt-3 text-xs">
                          <span className="text-[10px] text-slate-400">⏱️ তৈরি: {food.time}</span>
                          {renderItemCartButton(food, "food")}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )
            )}
          </div>
        )}

        {/* FASHION CATEGORY 👗 */}
        {activeCategory === "fashion" && (
          <div className="space-y-5">
            <div>
              <h2 className="text-base font-bold text-slate-900">👗 প্রিমিয়াম ফ্যাশন কালেকশন</h2>
              <p className="text-xs text-slate-500">বাঙালি কৃষ্টির পাঞ্জাবি, ঢাকার জামদানি এবং আধুনিক ডিজাইনার থ্রি-পিস</p>
            </div>

            {isCategoryLoading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                <SkeletonProductCard />
                <SkeletonProductCard />
                <SkeletonProductCard />
                <SkeletonProductCard />
              </div>
            ) : (
              allProducts.fashion && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {allProducts.fashion.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-3xl border border-slate-100 shadow-sm p-3.5 flex flex-col justify-between hover:border-slate-200 transition-all duration-300"
                    >
                      <div className="relative w-full h-40 rounded-2xl overflow-hidden mb-3">
                        <img
                          src={item.img}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-2 right-2 bg-slate-900/85 text-white text-[10px] font-bold px-2 py-0.5 rounded-lg">
                          ৳{item.price}
                        </span>
                      </div>

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-[10px] font-semibold text-indigo-600 uppercase tracking-wider">{item.unit}</p>
                          <h4 className="font-bold text-xs text-slate-800 truncate mt-0.5">{item.name}</h4>
                          <p className="text-[10px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">{item.desc}</p>
                        </div>

                        {renderItemCartButton(item, "fashion")}
                      </div>
                    </div>
                  ))}
                </div>
              )
            )}
          </div>
        )}

        {/* MEDICINE CATEGORY 💊 */}
        {activeCategory === "medicine" && (
          <div className="space-y-5">
            <div className="p-4 rounded-3xl bg-indigo-50/50 border border-indigo-100 flex flex-col md:flex-row justify-between md:items-center gap-3">
              <div>
                <h3 className="font-bold text-xs text-indigo-900 flex items-center gap-2">
                  <FileText className="h-4.5 w-4.5" />
                  প্রেসক্রিপশন আপলোড করুন (প্রেসক্রিপশন আবশ্যক কি?)
                </h3>
                <p className="text-[11px] text-slate-650 mt-1">প্রেসক্রিপশন স্ক্যান করিয়ে নিন এবং আমাদের ফার্মাসিস্ট সরাসরি ওষুধ বরাদ্দ করবেন।</p>
              </div>

              <div className="shrink-0">
                <label className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold py-2.5 px-4 rounded-xl cursor-pointer inline-block transition shadow shadow-indigo-500/10">
                  {rxUploaded ? "✓ আপলোড করা হয়েছে" : "ফাইল নির্বাচন করুন"}
                  <input
                    id="file-rx-upload"
                    type="file"
                    accept="image/*,application/pdf"
                    onChange={handleRxUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <div>
              <h2 className="text-base font-bold text-slate-900">💊 ওটিসি (OTC) ও প্রয়োজনীয় ফার্মা পণ্য</h2>
              <p className="text-xs text-slate-500">অতিরিক্ত গ্যাস্ট্রিক, জ্বর ও পেটের সমস্যা দূর করার ভেরিফাইড সব ঔষধ</p>
            </div>

            {isCategoryLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <SkeletonProductCard />
                <SkeletonProductCard />
                <SkeletonProductCard />
              </div>
            ) : (
              allProducts.medicine && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {allProducts.medicine.map((med) => (
                    <div
                      key={med.id}
                      className="bg-white rounded-3xl border border-slate-100 p-4 flex flex-col justify-between hover:border-indigo-300 transition-all shadow-sm"
                    >
                      <div>
                        <span className="text-[9px] uppercase font-extrabold tracking-wider bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-lg border border-indigo-100/30">
                          ভেরিফাইড ওটিসি
                        </span>
                        <h4 className="font-bold text-xs text-slate-800 mt-2">{med.name}</h4>
                        <p className="text-[10px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">{med.desc}</p>
                      </div>

                      <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
                        <div>
                          <span className="text-[9px] text-slate-400">{med.unit}</span>
                          <p className="font-bold text-xs text-slate-900">৳{med.price}</p>
                        </div>

                        {renderItemCartButton(med, "medicine")}
                      </div>
                    </div>
                  ))}
                </div>
              )
            )}
          </div>
        )}

        {/* RENTAL CAR CATEGORY 🚕 */}
        {activeCategory === "car" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-bold text-slate-800">🚕 ঢাকার চমৎকার লাক্সারি রেন্টাল কার</h2>
              <p className="text-xs text-slate-400">এসি দ্বারা সজ্জিত সেডান, এসইউভি ও বড় মাইক্রো বাস। ড্রাইভারের দৈনিক ফি অন্তর্ভুক্ত।</p>
            </div>

            {isCategoryLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <SkeletonProductCard />
                <SkeletonProductCard />
                <SkeletonProductCard />
              </div>
            ) : (
              allProducts.car && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {allProducts.car.map((item) => {
                    const isSelected = selectedCar?.id === item.id;
                    return (
                      <div
                        key={item.id}
                        className={`bg-white rounded-2xl border p-4 flex flex-col justify-between transition ${
                          isSelected ? "border-amber-500 ring-2 ring-amber-500/20 shadow-md" : "border-slate-100 shadow-sm"
                        }`}
                      >
                        <div>
                          <img
                            src={item.img}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-32 object-cover rounded-xl border border-slate-100"
                          />
                          <h4 className="font-bold text-xs text-slate-800 mt-3">{item.name}</h4>
                          <p className="text-[10px] text-slate-400 leading-relaxed mt-1">{item.desc}</p>
                          
                          <div className="mt-3 flex gap-2">
                            <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-bold">👤 {item.seat} সিট</span>
                            <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-bold">❄️ ১০০% এসি</span>
                          </div>
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-slate-50 pt-3">
                          <div>
                            <span className="text-[10px] text-slate-400">প্রতি ঘণ্টা:</span>
                            <p className="font-bold text-xs text-slate-900">৳{item.price}</p>
                          </div>

                          <button
                            id={`btn-select-car-${item.id}`}
                            onClick={() => setSelectedCar(item)}
                            className={`text-[11px] font-bold py-2 px-3.5 rounded-xl transition cursor-pointer ${
                              isSelected
                                ? "bg-amber-600 text-white"
                                : "bg-slate-100 hover:bg-slate-200 text-slate-800"
                            }`}
                          >
                            {isSelected ? "বাছাইকৃত ✓" : "গাড়ি নির্বাচন করুন"}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )
            )}

            {/* Complete Working Car Booking Form Sheet */}
            {selectedCar && (
              <motion.div
                id="form-car-booking"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-5 rounded-2xl border-2 border-amber-500/30 shadow-lg space-y-4"
              >
                <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                  <h3 className="font-bold text-xs text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                    🚗 বুকিং রিজার্ভেশন মডিউল • {selectedCar.name}
                  </h3>
                  <button
                    id="btn-close-car-form"
                    onClick={() => setSelectedCar(null)}
                    className="p-1 rounded-full hover:bg-slate-100 text-slate-400"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <form onSubmit={handleCarBookingSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3.5">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">যাত্রার শুরুর স্থান (Pick-On City/Area)</label>
                      <input
                        id="input-pickup-city"
                        type="text"
                        value={pickupCity}
                        onChange={(e) => setPickupCity(e.target.value)}
                        className="w-full px-3.5 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-amber-500 transition"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">গন্তব্য ঠিকানা (Destination)</label>
                      <input
                        id="input-dest-city"
                        type="text"
                        value={destCity}
                        onChange={(e) => setDestCity(e.target.value)}
                        className="w-full px-3.5 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-amber-500 transition"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-3.5">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 mb-1">ভ্রমণ সময়কাল (ঘণ্টা)</label>
                        <select
                          id="select-duration"
                          value={durationHours}
                          onChange={(e) => setDurationHours(Number(e.target.value))}
                          className="w-full px-3 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none"
                        >
                          {[2, 3, 4, 6, 8, 12, 24].map((h) => (
                            <option key={h} value={h}>{h} ঘণ্টা</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 mb-1">বুকিং দেওয়ার সময় স্লট</label>
                        <input
                          id="input-booking-time"
                          type="text"
                          value={bookingTime}
                          onChange={(e) => setBookingTime(e.target.value)}
                          className="w-full px-3 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none"
                          required
                        />
                      </div>
                    </div>

                    {/* Calculated total fare details with wallet safety warnings */}
                    <div className="p-3 bg-amber-500/5 rounded-xl border border-amber-500/20 flex justify-between items-center">
                      <div>
                        <span className="text-[10px] text-slate-500 font-bold uppercase block">মোট নির্ধারিত ভাড়া</span>
                        <strong className="text-amber-700 text-base font-display">৳{selectedCar.price * durationHours} BDT</strong>
                      </div>
                      <span className="text-[10px] text-slate-400">ড্রাইভার ও পরিবেশ ফি সহ</span>
                    </div>
                  </div>

                  <div className="md:col-span-2 text-right pt-3 border-t">
                    <button
                      id="btn-submit-car-booking"
                      type="submit"
                      className="bg-amber-600 hover:bg-amber-500 text-white font-bold py-3 px-6 rounded-xl text-xs uppercase cursor-pointer shadow-lg transition"
                    >
                      বুকিং নিশ্চিত করুন (ওয়ালেট থেকে সরাসরি কর্তন)
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </div>
        )}

        {/* PARCEL CATEGORY 📦 */}
        {activeCategory === "parcel" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-bold text-slate-900">📦 একতা এক্সপ্রেস পার্সেল ডেলিভারি</h2>
              <p className="text-xs text-slate-500">শহরের যেকোনো সীমানায় জরুরি কাগজপত্র, খাবার বা পণ্য নিরাপদে এবং দ্রুততম সময়ে ডেলিভারি।</p>
            </div>

            <form onSubmit={handleParcelSubmit} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-4">
              <h3 className="font-bold text-xs uppercase tracking-wider text-indigo-600 border-b pb-2 flex items-center gap-1.5 border-slate-50">
                <Compass className="h-4.5 w-4.5" />
                পার্সেল রুট ও যোগাযোগের বিবরণ
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Senders details */}
                <div className="space-y-3.5 bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
                  <h4 className="font-bold text-xs text-slate-700">📤 প্রেরকের বিবরণ (Sender Info)</h4>
                  
                  <div>
                    <label className="block text-[11px] text-slate-400 font-bold mb-1">নাম</label>
                    <input
                      id="input-sender-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white text-xs text-slate-700 focus:outline-none focus:border-indigo-500 transition"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 font-bold mb-1">মোবাইল নম্বর</label>
                    <input
                      id="input-sender-phone"
                      type="text"
                      value={senderPhone}
                      onChange={(e) => setSenderPhone(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white text-xs text-slate-700 focus:outline-none focus:border-indigo-500 transition"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 font-bold mb-1">পিকআপ ঠিকানা</label>
                    <input
                      id="input-sender-address"
                      type="text"
                      value={senderAddress}
                      onChange={(e) => setSenderAddress(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white text-xs text-slate-700 focus:outline-none focus:border-indigo-500 transition"
                      required
                    />
                  </div>
                </div>

                {/* Receiver Info */}
                <div className="space-y-3.5 bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
                  <h4 className="font-bold text-xs text-slate-700">📥 প্রাপকের বিবরণ (Receiver Info)</h4>
                  
                  <div>
                    <label className="block text-[11px] text-slate-400 font-bold mb-1">নাম</label>
                    <input
                      id="input-recipient-name"
                      type="text"
                      placeholder="যেমন: সায়েদ চৌধুরী"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white text-xs text-slate-700 focus:outline-none focus:border-indigo-500 transition"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 font-bold mb-1">মোবাইল নম্বর</label>
                    <input
                      id="input-recipient-phone"
                      type="text"
                      placeholder="যেমন: +৮৮০১৭১২-৪৪৫৫৬৬"
                      value={recipientPhone}
                      onChange={(e) => setRecipientPhone(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white text-xs text-slate-700 focus:outline-none focus:border-indigo-500 transition"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 font-bold mb-1">ডেলিভারি ঠিকানা</label>
                    <input
                      id="input-recipient-address"
                      type="text"
                      placeholder="রোড ১০, বনানী, ঢাকা"
                      value={recipientAddress}
                      onChange={(e) => setRecipientAddress(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white text-xs text-slate-700 focus:outline-none focus:border-indigo-500 transition"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Package weights slider & Category */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3.5 border-t border-slate-100">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">পার্সেল ক্যাটাগরি</label>
                  <select
                    id="select-package-tag"
                    value={packageType}
                    onChange={(e) => setPackageType(e.target.value)}
                    className="w-full p-2.5 border rounded-xl bg-slate-50 text-xs focus:outline-none focus:border-indigo-500 transition"
                  >
                    {["ডকুমেন্ট", "সাধারণ কার্টন", "খাবার", "কাচের জিনিস", "মেডিকেল আইটেম"].map((tag) => (
                      <option key={tag} value={tag}>{tag}</option>
                    ))}
                  </select>
                </div>

                {/* Weight range slider */}
                <div>
                  <div className="flex justify-between items-center text-xs text-slate-600 mb-1.5">
                    <span className="font-bold">পার্সেল ওজন (কেজি)</span>
                    <strong className="text-indigo-600">{parcelWeight} কেজি</strong>
                  </div>
                  <input
                    id="slider-parcel-weight"
                    type="range"
                    min="1"
                    max="15"
                    value={parcelWeight}
                    onChange={(e) => setParcelWeight(Number(e.target.value))}
                    className="w-full accent-indigo-650 cursor-pointer"
                  />
                </div>
              </div>

              {/* Fare Summary Box & Action */}
              <div className="bg-indigo-950 text-white p-5 rounded-3xl flex flex-col md:flex-row justify-between md:items-center gap-3">
                <div>
                  <span className="text-[10px] text-slate-300 uppercase font-bold tracking-widest block">মোট আনুমানিক পার্সেল ভাড়া</span>
                  <strong className="text-xl font-display font-bold text-indigo-400">৳{50 + (parcelWeight * 15)} BDT</strong>
                </div>

                <button
                  id="btn-summon-parcel-rider"
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-6 py-3 rounded-xl text-xs transition uppercase cursor-pointer shadow-sm"
                >
                  🏍️ পার্সেল রাইডার ডাকুন (তাত্ক্ষণিক পিকআপ)
                </button>
              </div>
            </form>
          </div>
        )}

        {/* HOME SERVICE CATEGORY 🏠 */}
        {activeCategory === "service" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-bold text-slate-800">🏠 দক্ষ বাসা-বাড়ি সার্ভিস বিশেষজ্ঞ</h2>
              <p className="text-xs text-slate-400">আপনার এলাকায় বিশ্বস্ত ও প্রশংসিত ইলেকট্রিশিয়ান, প্লাম্বার ও এসি মিস্ত্রি বুক করুন আজই।</p>
            </div>

            {isCategoryLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
                <SkeletonProductCard />
                <SkeletonProductCard />
                <SkeletonProductCard />
                <SkeletonProductCard />
              </div>
            ) : (
              allProducts.service && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
                  {allProducts.service.map((srv) => {
                    const isSelected = selectedService?.id === srv.id;
                    return (
                      <div
                        key={srv.id}
                        className={`bg-white rounded-2xl border p-3 flex flex-col justify-between transition ${
                          isSelected ? "border-purple-500 ring-2 ring-purple-500/20 shadow-sm" : "border-slate-100 shadow-sm"
                        }`}
                      >
                        <div>
                          <img
                            src={srv.img}
                            alt={srv.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-28 object-cover rounded-xl border border-slate-100"
                          />
                          <span className="inline-block bg-purple-50 text-purple-700 text-[9px] font-bold px-2 py-0.5 rounded-md mt-2">
                            {srv.group}
                          </span>
                          <h4 className="font-bold text-xs text-slate-800 mt-1.5 leading-snug">{srv.name}</h4>
                          <p className="text-[10px] text-slate-400 leading-relaxed mt-1 line-clamp-2">{srv.desc}</p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between">
                          <div>
                            <span className="text-[9px] text-slate-400">বেসিক ভিজিট:</span>
                            <p className="font-bold text-xs text-slate-900">৳{srv.price}</p>
                          </div>

                          <button
                            id={`btn-select-service-${srv.id}`}
                            onClick={() => setSelectedService(srv)}
                            className={`text-[10px] font-bold py-1.5 px-3 rounded-xl transition cursor-pointer ${
                              isSelected ? "bg-purple-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                            }`}
                          >
                            {isSelected ? "মনোনীত ✓" : "বুকিং"}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )
            )}

            {/* Complete Working Appointment form */}
            {selectedService && (
              <motion.div
                id="form-service-booking"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-5 rounded-2xl border-2 border-purple-500/30 shadow-lg space-y-4"
              >
                <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                  <h3 className="font-bold text-xs text-purple-900 uppercase tracking-widest">
                    🏠 সার্ভিস বুকিং ফরম • {selectedService.name}
                  </h3>
                  <button
                    id="btn-close-service-form"
                    onClick={() => setSelectedService(null)}
                    className="p-1 rounded-full hover:bg-slate-100 text-slate-400"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <form onSubmit={handleServiceSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3.5">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">বাসার ঠিকানা (ঠিকানায় টেকনিশিয়ান যাবেন)</label>
                      <input
                        id="input-service-address"
                        type="text"
                        value={serviceAddress}
                        onChange={(e) => setServiceAddress(e.target.value)}
                        className="w-full px-3.5 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-3.5">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 mb-1">ভিজিট করার দিন</label>
                        <input
                          id="input-service-date"
                          type="date"
                          value={serviceDate}
                          onChange={(e) => setServiceDate(e.target.value)}
                          className="w-full px-3 py-2 border rounded-xl text-xs bg-slate-50 focus:outline-none"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 mb-1">সুবিধাজনক সময় স্লট</label>
                        <select
                          id="select-service-slot"
                          value={serviceTimeSlot}
                          onChange={(e) => setServiceTimeSlot(e.target.value)}
                          className="w-full px-2 py-2 border rounded-xl text-xs bg-slate-50 focus:outline-none"
                        >
                          {["সকাল ৯:০০ - দুপুর ১২:০০", "দুপুর ১২:০০ - দুপুর ৩:০০", "দুপুর ৩:০০ - সন্ধ্যা ৬:০০", "সন্ধ্যা ৬:০০ - রাত ৯:০০"].map((slot) => (
                            <option key={slot} value={slot}>{slot}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-2 flex flex-col sm:flex-row justify-between items-center bg-purple-500/5 p-4 rounded-2xl border border-purple-200 mt-2 gap-3">
                    <div className="text-center sm:text-left">
                      <span className="text-[10px] text-slate-500 block">বেসিক টেকনিশিয়ান ভিজিট ফি</span>
                      <strong className="text-purple-800 text-base font-display">৳{selectedService.price} BDT</strong>
                    </div>

                    <button
                      id="btn-submit-service-booking"
                      type="submit"
                      className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 px-6 rounded-xl text-xs transition uppercase cursor-pointer shadow-lg"
                    >
                      অ্যাপয়েন্টমেন্ট সম্পন্ন করুন
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </div>
        )}
      </main>



      {/* 8. SHOPPING CART / CHEKOUT DRAWER SHEET */}
      <AnimatePresence>
        {isCartDrawerOpen && (
          <React.Fragment>
            {/* Backdrop */}
            <motion.div
              id="cart-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartDrawerOpen(false)}
              className="fixed inset-0 bg-black/50 z-50 pointer-events-auto"
            />

            {/* Checkout Drawer panel */}
            <motion.div
              id="cart-drawer"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="fixed inset-x-0 bottom-0 max-h-[92vh] md:max-h-[85vh] bg-white rounded-t-3xl z-50 shadow-2xl overflow-y-auto flex flex-col p-5 mx-auto max-w-lg text-slate-800"
            >
              {/* Grab handle */}
              <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-4" />

              <div className="flex justify-between items-center pb-3 border-b">
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-900 flex items-center gap-2">
                    🛒 আমার কেনাকাটা থলি (অর্ডার খাতা)
                  </h3>
                  <p className="text-xs text-slate-400">২১ মিনিট এক্সপ্রেস হোমডেলিভারিতে অর্ডারিং</p>
                </div>
                <button
                  id="btn-close-cart-drawer"
                  onClick={() => setIsCartDrawerOpen(false)}
                  className="p-1 rounded-full hover:bg-slate-100 text-slate-400"
                >
                  <X className="h-5.5 w-5.5" />
                </button>
              </div>

              {/* Items listing */}
              <div className="space-y-3.5 my-4 flex-1">
                {cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.product.img}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="h-11 w-11 object-cover rounded-lg border"
                      />
                      <div>
                        <h4 className="font-bold text-xs text-slate-800 line-clamp-1">{item.product.name}</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">একক দর: ৳{item.product.price} ({item.product.unit})</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {/* Quantity adjustments */}
                      <div className="flex items-center gap-1.5 bg-white border rounded-lg p-1">
                        <button
                          id={`qty-minus-${item.product.id}`}
                          onClick={() => updateCartQuantity(item.product.id, -1)}
                          className="h-6 w-6 rounded hover:bg-slate-100 flex items-center justify-center font-bold text-xs"
                        >
                          <Minus className="h-3 w-3 text-slate-500" />
                        </button>
                        <span className="text-xs font-bold font-display px-1.5">{item.quantity}</span>
                        <button
                          id={`qty-plus-${item.product.id}`}
                          onClick={() => updateCartQuantity(item.product.id, 1)}
                          className="h-6 w-6 rounded hover:bg-slate-100 flex items-center justify-center font-bold text-xs"
                        >
                          <Plus className="h-3 w-3 text-slate-500" />
                        </button>
                      </div>

                      <strong className="text-xs font-bold text-slate-950 min-w-[55px] text-right">
                        ৳{item.product.price * item.quantity}
                      </strong>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo code component */}
              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100 mb-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Tag className="h-4.5 w-4.5 text-emerald-600 shrink-0" />
                  <div className="text-left">
                    <p className="text-xs font-bold text-emerald-800">আজকের বিশেষ প্রোমো কোড ব্যবহার করুন</p>
                    <p className="text-[10px] text-emerald-600">গ্রোসারি কেনাকাটায় ২০% ছাড় কোড: <strong>EKOTA20</strong></p>
                  </div>
                </div>

                {!appliedPromo ? (
                  <button
                    id="btn-apply-promo"
                    type="button"
                    onClick={() => {
                      setAppliedPromo(true);
                    }}
                    className="bg-emerald-600 text-white font-bold py-1.5 px-3 rounded-lg text-xs transition hover:bg-emerald-500 cursor-pointer"
                  >
                    কোড দিন
                  </button>
                ) : (
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-1 rounded-lg">✓ দেওয়া হয়েছে</span>
                )}
              </div>

              {/* Checkout cost tables */}
              <div className="space-y-1.5 p-4 bg-slate-50/50 rounded-2xl border mb-4 text-xs font-medium text-slate-600">
                <div className="flex justify-between">
                  <span>উপ-মোট মূল্য:</span>
                  <span className="font-bold text-slate-800">৳{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>প্রোমো কোড ডিসকাউন্ট (২০%):</span>
                    <span className="font-bold">-৳{discount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Standard ডেলিভারি ফি:</span>
                  <span className="font-bold text-slate-800">৳{deliveryFee}</span>
                </div>
                <div className="flex justify-between text-sm font-black text-slate-950 border-t pt-2 mt-2">
                  <span>সবমিলিয়ে পরিশোধযোগ্য মূল্য:</span>
                  <span className="font-display">৳{totalCost}</span>
                </div>
              </div>

              {/* Payment Method selector with wallet balances */}
              <div className="mb-5">
                <label className="block text-xs font-bold text-slate-500 mb-2">অর্থ পরিশোধের মাধ্যম নির্বাচন করুন:</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    id="btn-payment-wallet"
                    type="button"
                    onClick={() => setPaymentMethod("wallet")}
                    className={`p-3 text-xs font-bold rounded-xl border text-center transition cursor-pointer flex flex-col items-center justify-center gap-1 ${
                      paymentMethod === "wallet"
                        ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                        : "border-slate-200 bg-white hover:bg-slate-50 text-slate-600"
                    }`}
                  >
                    <span>👛 একতা ওয়ালেট পে</span>
                    <span className="text-[10px] text-slate-400">বর্তমান: ৳{wallet.balance}</span>
                  </button>

                  <button
                    id="btn-payment-cod"
                    type="button"
                    onClick={() => setPaymentMethod("cash")}
                    className={`p-3 text-xs font-bold rounded-xl border text-center transition cursor-pointer flex flex-col items-center justify-center gap-1 ${
                      paymentMethod === "cash"
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-200 bg-white hover:bg-slate-50 text-slate-600"
                    }`}
                  >
                    <span>🏍️ ক্যাশ অন ডেলিভারি</span>
                    <span className="text-[10px] opacity-75">হাতে হাতে টাকা</span>
                  </button>
                </div>
                {paymentMethod === "wallet" && wallet.balance < totalCost && (
                  <div className="mt-2.5 p-2 rounded-lg bg-red-50 text-red-700 text-[10px] border border-red-100 flex items-center gap-1.5">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>ওয়ালেট ব্যালেন্স অপর্যাপ্ত। দয়া করে ওয়ালেট রিচার্জ করুন।</span>
                  </div>
                )}
              </div>

              {/* Order Submit */}
              <button
                id="btn-checkout-submit"
                onClick={handleCheckout}
                disabled={paymentMethod === "wallet" && wallet.balance < totalCost}
                className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:hover:bg-emerald-600 text-white font-black py-4 rounded-2xl text-xs transition tracking-wide shadow-lg uppercase cursor-pointer"
              >
                অর্ডার নিশ্চিত করুন (২১ মিনিটে ডেলিভারি শুরু)
              </button>
            </motion.div>
          </React.Fragment>
        )}
      </AnimatePresence>

      {/* PERSISTENT BOTTOM BASKET & DELIVERY BAR */}
      <AnimatePresence>
        {cart.length > 0 && (
          <motion.div
            id="persistent-basket-footer"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
            className="fixed bottom-0 inset-x-0 bg-white border-t border-slate-100 z-40 shadow-[0_-8px_30px_rgb(0,0,0,0.08)] md:rounded-t-3xl max-w-lg mx-auto"
          >
            <div className="p-4 flex items-center justify-between gap-3">
              <div className="text-left py-0.5">
                <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider block leading-none">মোট শপিং বাস্কেট</span>
                <div className="flex items-baseline gap-1.5 mt-1.5">
                  <strong className="text-lg font-black text-indigo-650 leading-none font-display">৳{totalCost} BDT</strong>
                  <span className="text-[10px] text-slate-500">({cart.reduce((sum, item) => sum + item.quantity, 0)}টি জিনিস)</span>
                </div>
              </div>

              <button
                id="btn-bottom-open-checkout"
                onClick={() => setIsCartDrawerOpen(true)}
                className="bg-indigo-600 hover:bg-indigo-505 text-white font-bold py-3 px-5 rounded-2xl text-xs transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-md shadow-indigo-600/10 active:scale-95"
              >
                <ShoppingCart className="h-4.5 w-4.5 animate-pulse" />
                <span>আমার বাস্কেট ও ডেলিভারি দেখুন</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      </>
      )}

      {/* FIXED FLOATING APP SUITE SWITCHER */}
      <AppSuiteSwitcher currentPath={currentPath} onNavigate={navigateToPath} />

      {/* ID DRAWERS OVERLAYS */}
      <AIChatDrawer
        isOpen={isAIChatOpen}
        onClose={() => setIsAIChatOpen(false)}
        walletBalance={wallet.balance}
        onRefreshData={fetchData}
      />

      <WalletDrawer
        isOpen={isWalletOpen}
        onClose={() => setIsWalletOpen(false)}
        balance={wallet.balance}
        transactions={wallet.transactions}
        onDeposit={handleDeposit}
      />

      <NotificationDrawer
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
        notifications={notifications}
        onMarkAllRead={handleMarkAllRead}
        onClear={handleClearNotifications}
      />

      <LocationDrawer
        isOpen={isLocationOpen}
        onClose={() => setIsLocationOpen(false)}
        currentAddress={deliveryAddress}
        onSaveAddress={(addr) => {
          setDeliveryAddress(addr);
          setNotifications((prev) => [
            {
              id: `notif_loc_${Date.now()}`,
              title: "ডেলিভারি ঠিকানা আপডেট 📍",
              body: `আপনার ডেলিভারি ঠিকানা সফলভাবে পরিবর্তন করে '${addr}' করা হয়েছে।`,
              time: "এইমাত্র",
              read: false
            },
            ...prev
          ]);
        }}
      />

      <ProfileDrawer
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        email="miahhridoy977@gmail.com"
        orders={orders}
        carBookings={carBookings}
        parcelBookings={parcelBookings}
        serviceBookings={serviceBookings}
        onRateOrder={handleRateOrder}
        onOpenWallet={() => {
          setIsProfileOpen(false);
          setIsWalletOpen(true);
        }}
        onOpenNotifications={() => {
          setIsProfileOpen(false);
          setIsNotificationOpen(true);
        }}
        onOpenChat={() => {
          setIsProfileOpen(false);
          setIsAIChatOpen(true);
        }}
        appLang={appLang}
        changeLanguage={changeLanguage}
      />

      <QRScannerDrawer
        isOpen={isQRScannerOpen}
        onClose={() => setIsQRScannerOpen(false)}
        allProducts={allProducts}
        onAddToCart={addToCart}
      />

      <MapTrackerModal
        isOpen={isMapModalOpen}
        onClose={() => setIsMapModalOpen(false)}
        trackerType={mapTrackerType}
        data={activeMapData}
        userAddress={deliveryAddress}
      />

    </div>
  );
}
