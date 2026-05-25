import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, User, ShoppingBag, Truck, Wrench, Car, Award, ChevronRight, Phone, Star,
  MapPin, Heart, Bell, Settings as SettingsIcon, Ticket, RefreshCw, Send, Check, 
  ShieldCheck, Scale, FileText, Gift, LogOut, LogIn, ChevronLeft, Save, Plus, 
  Trash2, HelpCircle, MessageSquare, Copy, Coins, Users, QrCode, Building, 
  AlertTriangle, Share2, History, Tag, Bookmark
} from "lucide-react";
import { Order, CarBooking, ParcelBooking, ServiceBooking } from "../types";
import { translations } from "../utils/translations";

interface OrderCardProps {
  key?: string;
  ord: Order;
  onRateOrder: (orderId: string, rating: number, feedback: string) => Promise<any>;
}

function OrderCard({ ord, onRateOrder }: OrderCardProps) {
  const [selectedRating, setSelectedRating] = useState<number>(0);
  const [hoveredRating, setHoveredRating] = useState<number>(0);
  const [tempFeedback, setTempFeedback] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [justSubmitted, setJustSubmitted] = useState<boolean>(false);

  const handleSubmit = async () => {
    if (selectedRating === 0) {
      alert("অনুগ্রহ করে অন্তত ১টি স্টার রেটিং সিলেক্ট করুন!");
      return;
    }
    setIsSubmitting(true);
    try {
      await onRateOrder(ord.id, selectedRating, tempFeedback);
      setJustSubmitted(true);
    } catch (err) {
      console.error(err);
      alert("দুঃখিত, রেটিং সাবমিট করা যায়নি। আবার চেষ্টা করুন।");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isDelivered = ord.status === "ডেলিভারি সম্পন্ন" || ord.status === "Delivered";

  return (
    <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm space-y-3 relative overflow-hidden">
      <div className="flex justify-between items-center text-xs">
        <span className="font-bold text-slate-850">অর্ডার নম্বর: {ord.id}</span>
        <span className={`px-2.5 py-0.5 rounded-full font-bold border ${
          isDelivered 
            ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
            : "bg-indigo-50 text-indigo-700 border-indigo-100 animate-pulse"
        }`}>
          {ord.status}
        </span>
      </div>

      <div className="border-t border-b border-slate-100 py-2 space-y-1.5">
        {ord.items.map((it: any, i: number) => (
          <div key={i} className="flex justify-between text-xs text-slate-600">
            <span>{it.product.name} × {it.quantity}</span>
            <span className="font-medium text-slate-700">৳{it.product.price * it.quantity}</span>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center text-xs">
        <span className="text-slate-400">মেথড: {ord.paymentMethod === "wallet" ? "ওয়ালেট" : "ক্যাশ"}</span>
        <span className="font-bold text-slate-900 text-sm">থালাবিল: ৳{ord.totalAmount}</span>
      </div>

      {isDelivered && (
        <div className="mt-3 pt-3 border-t border-dashed border-slate-200 space-y-2">
          {(ord.rating || justSubmitted) ? (
            <div className="p-3 rounded-xl bg-emerald-50/50 border border-emerald-100 text-xs space-y-1.5">
              <div className="flex items-center gap-1">
                <span className="text-emerald-800 font-bold">আপনার রেটিং:</span>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const active = star <= (ord.rating || selectedRating);
                    return (
                      <Star
                        key={star}
                        className={`h-3.5 w-3.5 ${
                          active ? "text-amber-500 fill-amber-400" : "text-slate-200"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
              {(ord.feedback || tempFeedback) && (
                <p className="text-slate-600 italic bg-white/70 p-2 rounded-lg border border-slate-100 text-[11px] leading-relaxed">
                  " {ord.feedback || tempFeedback} "
                </p>
              )}
              <div className="text-[10px] text-emerald-700 font-semibold flex items-center gap-1 pt-0.5">
                <span>✓ মূল্যায়ন করার জন্য ধন্যবাদ! একতা পরিবারের পাশে থাকুন।</span>
              </div>
            </div>
          ) : (
            <div className="space-y-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <p className="text-[11px] text-slate-600 font-bold leading-relaxed">
                🎉 সম্পন্ন! কেমন ছিল একতা এক্সপ্রেসের ডেলিভারি সেবা? রেটিং দিন:
              </p>
              
              <div className="flex items-center gap-1.5 select-none focus:outline-none">
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = star <= (hoveredRating || selectedRating);
                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setSelectedRating(star)}
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(0)}
                      className="transition-all duration-150 transform hover:scale-125 focus:outline-none cursor-pointer"
                    >
                      <Star
                        className={`h-5 w-5 ${
                          active ? "text-amber-500 fill-amber-300" : "text-slate-300"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="space-y-1">
                <textarea
                  value={tempFeedback}
                  onChange={(e) => setTempFeedback(e.target.value)}
                  placeholder="রাইডারের ব্যবহার বা ডেলিভারি নিয়ে মন্তব্য লিখুন..."
                  className="w-full bg-white border border-slate-200 focus:border-indigo-505 rounded-xl p-2.5 text-xs focus:outline-none resize-none h-14 text-slate-800 placeholder-slate-400"
                />
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="w-full bg-indigo-600 hover:bg-indigo-550 text-white text-[10px] font-bold py-1.5 rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? "সাবমিট করা হচ্ছে..." : "মূল্যবান ফিডব্যাক পাঠান 🚀"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

interface ProfileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  email: string;
  orders: Order[];
  carBookings: CarBooking[];
  parcelBookings: ParcelBooking[];
  serviceBookings: ServiceBooking[];
  onRateOrder: (orderId: string, rating: number, feedback: string) => Promise<any>;
  onOpenWallet?: () => void;
  onOpenNotifications?: () => void;
  onOpenChat?: () => void;
  appLang: "bn" | "en";
  changeLanguage: (newLang: "bn" | "en") => void;
}

export default function ProfileDrawer({
  isOpen,
  onClose,
  email,
  orders,
  carBookings,
  parcelBookings,
  serviceBookings,
  onRateOrder,
  onOpenWallet,
  onOpenNotifications,
  onOpenChat,
  appLang,
  changeLanguage
}: ProfileDrawerProps) {
  // Navigation State
  const [subPage, setSubPage] = useState<string | null>(null);

  // Selected Order for details modal in History Screen
  const [selectedHistoryOrder, setSelectedHistoryOrder] = useState<Order | null>(null);

  // Custom Colored Labels for Orders (Organized by Order ID)
  const [orderLabels, setOrderLabels] = useState<Record<string, { text: string; color: string }>>(() => {
    try {
      const saved = localStorage.getItem("order_custom_labels");
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  // State for adding/modifying order label
  const [editingLabelOrderId, setEditingLabelOrderId] = useState<string | null>(null);
  const [customLabelText, setCustomLabelText] = useState("");
  const [selectedLabelColor, setSelectedLabelColor] = useState("indigo");

  const saveOrderLabel = (orderId: string, text: string, color: string) => {
    const updated = { ...orderLabels };
    if (!text.trim()) {
      delete updated[orderId];
    } else {
      updated[orderId] = { text: text.trim(), color };
    }
    setOrderLabels(updated);
    localStorage.setItem("order_custom_labels", JSON.stringify(updated));
    setEditingLabelOrderId(null);
    setCustomLabelText("");
  };

  // Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);

  // Profile Data State
  const [userInfo, setUserInfo] = useState({
    name: "মোঃ হৃদয় মিয়া",
    phone: "+৮৮০ ১৮৭৩-৩৪৫৬৭২",
    email: email,
    dob: "১৯৯৮-১০-১২",
    completeProgress: 80,
  });

  // Local Addresses State
  const [addresses, setAddresses] = useState([
    { id: "1", tag: "🏠 বাসা (Home)", baddr: "হাউজ ৪, রোড ৫, গুলশান-২, ঢাকা-১২১২" },
    { id: "2", tag: "💼 অফিস (Office)", baddr: "ওরাসিস ক্যাপিটাল আইকন টাওয়ার, গুলশান-১, ঢাকা" }
  ]);
  const [newTag, setNewTag] = useState("");
  const [newBaddr, setNewBaddr] = useState("");

  // Wishlist State
  const [wishlistItems, setWishlistItems] = useState([
    { id: "w1", name: "দেশি মসুর ডাল (১ কেজি)", price: 140, img: "🍛", category: "গালামাল" },
    { id: "w2", name: "স্পেশাল বাসমতি চিকেন কাচ্চি বিরিয়ানি", price: 230, img: "🍗", category: "ফুড" },
    { id: "w3", name: "ডিউরেক্স ফেদারলাইট কনডম ৩-প্যাক", price: 160, img: "🩹", category: "ফার্মেসি" }
  ]);

  // Active bookings selected nested Tab tracker inside bookings subPage
  const [activeTab, setActiveTab] = useState<"orders" | "cars" | "parcels" | "services">("orders");

  // App settings state
  const [settings, setSettings] = useState({
    pushNotification: true,
    trackingSound: true,
    emailReceipt: false,
    themeLight: true,
    security2FA: true,
  });

  // Loyalty points rewards state
  const [loyaltyPoints, setLoyaltyPoints] = useState(1250);

  // FAQ Accordion expanded IDs
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Guest Account login simulator state
  const [loginPhone, setLoginPhone] = useState("");
  const [loginOTP, setLoginOTP] = useState("");
  const [loginStep, setLoginStep] = useState<1 | 2>(1);

  // Dynamic feedback notices / snackbar notifications
  const [toast, setToast] = useState<{ msg: string; type: "success" | "info" } | null>(null);

  const triggerToast = (msg: string, type: "success" | "info" = "success") => {
    setToast({ msg, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    triggerToast(`✓ "${code}" কপি করা হয়েছে!`, "success");
  };

  const activeBookingsCount = orders.length + carBookings.length + parcelBookings.length + serviceBookings.length;

  return (
    <AnimatePresence>
      {isOpen && (
        <React.Fragment>
          {/* Backdrop screen protection click-off */}
          <motion.div
            id="profile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-50 pointer-events-auto backdrop-blur-xs"
          />

          {/* Side Drawer Panel */}
          <motion.div
            id="profile-drawer-body"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 24, stiffness: 220 }}
            className="fixed inset-y-0 left-0 w-full md:w-[425px] bg-slate-50 z-50 flex flex-col shadow-2xl overflow-hidden text-slate-800"
          >
            {/* Header Area banner */}
            <div className="p-4.5 bg-indigo-950 text-white relative flex justify-between items-start border-b border-indigo-900">
              {/* Abs mesh background glow */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.25),transparent_70%)] pointer-events-none" />

              {isLoggedIn ? (
                <div className="flex items-center gap-3 w-full relative z-10 select-none">
                  <div className="h-13 w-13 bg-indigo-600 hover:bg-indigo-500 rounded-2xl flex items-center justify-center font-black text-white text-lg shadow-lg shadow-indigo-600/30 border border-indigo-400/20 uppercase transition cursor-pointer" onClick={() => setSubPage("edit_profile")}>
                    {userInfo.name.slice(0, 4)}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-display font-bold text-[15px] leading-tight text-white">{userInfo.name}</h3>
                      <span className="bg-amber-400 text-amber-950 text-[9px] px-1.5 py-0.2 rounded font-black tracking-tight select-none border border-amber-300">GOLD</span>
                    </div>
                    <p className="text-xs text-indigo-200 mt-0.5 font-mono">{userInfo.email}</p>
                    <p className="text-[10px] text-indigo-300 mt-0.5">{userInfo.phone}</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3 w-full relative z-10">
                  <div className="h-12 w-12 bg-slate-850 border border-slate-700 text-slate-400 rounded-2xl flex items-center justify-center text-xl">
                    👤
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-white">অতিথি সেশন (Guest Account)</h3>
                    <p className="text-[11px] text-slate-400">লগইন করে একতা এক্সপ্রেস সুপার অফার উপভোগ করুন</p>
                  </div>
                </div>
              )}

              <button
                id="btn-close-pdrawer"
                onClick={onClose}
                className="p-1.5 rounded-xl hover:bg-white/10 text-indigo-200 hover:text-white transition z-10 shrink-0 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Inner Dashboard Page and SubPages Router */}
            <div className="flex-1 overflow-y-auto no-scrollbar relative flex flex-col pointer-events-auto">
              <AnimatePresence mode="wait">
                {subPage === null ? (
                  /* ========================================================================================= */
                  /*                                   MAIN PROFILE DASHBOARD MENU                             */
                  /* ========================================================================================= */
                  <motion.div
                    key="main-dash"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="p-4 space-y-4"
                  >
                    {/* Log In trigger / Profile Complete Header Block */}
                    {!isLoggedIn ? (
                      <div className="bg-gradient-to-br from-indigo-900 to-slate-900 p-4 rounded-2xl text-white border border-indigo-805/40 shadow-md space-y-3 relative overflow-hidden">
                        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none text-7xl font-bold">🔒</div>
                        <p className="text-xs text-indigo-100 leading-relaxed font-medium">কোনো একাউন্ট নেই? এখনই লগইন বা মাত্র ৫ সেকেন্ডে নতুন প্রোফাইল তৈরি করুন এবং ওয়ালেট সুবিধা নিন!</p>
                        <button
                          type="button"
                          onClick={() => setSubPage("login")}
                          className="w-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold py-2.5 rounded-xl shadow-lg transition flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <LogIn className="h-4 w-4" />
                          <span>একাউন্টে লগ-ইন / সাইন-আপ করুন</span>
                        </button>
                      </div>
                    ) : (
                      /* Complete Profile Banner layout */
                      <div 
                        onClick={() => setSubPage("edit_profile")}
                        className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 p-3.5 rounded-2xl shadow-xs space-y-1.5 cursor-pointer hover:border-amber-300 transition transform hover:scale-[1.01]"
                      >
                        <div className="flex justify-between items-center text-xs font-bold text-amber-900">
                          <span className="flex items-center gap-1">✨ আপনার প্রোফাইল সম্পূর্ণ করুন</span>
                          <span className="text-[10px] bg-amber-200 px-1.5 py-0.2 rounded-full">{userInfo.completeProgress}% সম্পন্ন</span>
                        </div>
                        <div className="w-full bg-amber-200/50 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-gradient-to-r from-amber-500 to-orange-500 h-full rounded-full transition-all duration-500" style={{ width: `${userInfo.completeProgress}%` }} />
                        </div>
                        <p className="text-[10.5px] text-amber-700 font-medium">জন্মনিবন্ধন এড্রেস ও ছবি পূরণ করে বোনাস টিকিট জিতে নিন ২০ মেথডের মধ্যে!</p>
                      </div>
                    )}

                    {/* Quick Access Tracker Navigation Group */}
                    {isLoggedIn && (
                      <div 
                        onClick={() => setSubPage("bookings")}
                        className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xs hover:border-indigo-200 transition cursor-pointer flex justify-between items-center group relative overflow-hidden"
                      >
                        <div className="absolute top-0 right-0 h-full w-1 bg-indigo-600" />
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
                            <ShoppingBag className="h-4.5 w-4.5" />
                          </div>
                          <div>
                            <h4 className="text-[12.5px] font-black text-slate-800 leading-none flex items-center gap-1.5">
                              আমার একটিভ বুকিং ও ট্র্যাকার
                              <span className="text-[10px] bg-red-50 text-red-600 font-bold px-1.5 py-0.2 rounded-full border border-red-100 animate-pulse">{activeBookingsCount}টি একটিভ</span>
                            </h4>
                            <p className="text-[10px] text-slate-400 font-bold mt-1.5">ফুড, রাইড, পার্সেল এবং সার্ভিস ওয়ালেট রেটিং ড্যাশবোর্ড</p>
                          </div>
                        </div>
                        <ChevronRight className="h-5 w-5 text-slate-350 group-hover:text-slate-500 transition-all transform group-hover:translate-x-0.5" />
                      </div>
                    )}

                    {/* ======================= BLOCK (1): YOUR INFORMATION BLOCK ======================= */}
                    <div className="space-y-2">
                      <h4 className="text-[10.5px] font-black text-slate-400 uppercase tracking-widest pl-1">ব্যবহারকারী তথ্য খাতা (Your Info)</h4>
                      
                      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden divide-y divide-slate-100">
                        {/* Edit Profile */}
                        <div 
                          onClick={() => setSubPage("edit_profile")}
                          className="flex justify-between items-center p-3 hover:bg-slate-50 cursor-pointer transition group"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="h-8 w-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center"><User className="h-4 w-4" /></span>
                            <span className="text-[12px] font-black text-slate-700">এডিট প্রোফাইল (Edit Profile)</span>
                          </div>
                          <ChevronRight className="h-4.5 w-4.5 text-slate-300 group-hover:text-slate-500 transition-transform" />
                        </div>

                        {/* Address Book */}
                        <div 
                          onClick={() => setSubPage("address_book")}
                          className="flex justify-between items-center p-3 hover:bg-slate-50 cursor-pointer transition group"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="h-8 w-8 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center"><MapPin className="h-4 w-4" /></span>
                            <span className="text-[12px] font-black text-slate-700">ঠিকানা বুক (Address Book)</span>
                          </div>
                          <span className="text-[10px] text-slate-400 font-bold mr-1">{addresses.length}টি সংরক্ষিত</span>
                          <ChevronRight className="h-4.5 w-4.5 text-slate-300 group-hover:text-slate-500 transition-transform" />
                        </div>

                        {/* Wishlist */}
                        <div 
                          onClick={() => setSubPage("wishlist")}
                          className="flex justify-between items-center p-3 hover:bg-slate-50 cursor-pointer transition group"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="h-8 w-8 bg-red-50 text-red-600 rounded-lg flex items-center justify-center"><Heart className="h-4 w-4" /></span>
                            <span className="text-[12px] font-black text-slate-700">আমার পছন্দের তালিকা (Wishlist)</span>
                          </div>
                          <span className="text-[10px] text-red-600 font-bold mr-1">{wishlistItems.length}টি আইটেম</span>
                          <ChevronRight className="h-4.5 w-4.5 text-slate-300 group-hover:text-slate-500 transition-transform" />
                        </div>

                        {/* Notifications */}
                        <div 
                          onClick={() => {
                            if (onOpenNotifications) onOpenNotifications();
                          }}
                          className="flex justify-between items-center p-3 hover:bg-slate-50 cursor-pointer transition group"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="h-8 w-8 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center animate-pulse"><Bell className="h-4 w-4" /></span>
                            <span className="text-[12px] font-black text-slate-700">বিজ্ঞপ্তি (Notifications)</span>
                          </div>
                          <ChevronRight className="h-4.5 w-4.5 text-slate-300 group-hover:text-slate-500 transition-transform" />
                        </div>

                        {/* Settings */}
                        <div 
                          onClick={() => setSubPage("settings")}
                          className="flex justify-between items-center p-3 hover:bg-slate-50 cursor-pointer transition group"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="h-8 w-8 bg-slate-50 text-slate-600 rounded-lg flex items-center justify-center"><SettingsIcon className="h-4 w-4" /></span>
                            <span className="text-[12px] font-black text-slate-700">অ্যাপ সেটিংস (Settings)</span>
                          </div>
                          <ChevronRight className="h-4.5 w-4.5 text-slate-300 group-hover:text-slate-500 transition-transform" />
                        </div>

                        {/* Order History */}
                        <div 
                          onClick={() => setSubPage("order_history")}
                          className="flex justify-between items-center p-3 hover:bg-slate-50 cursor-pointer transition group"
                          id="menu-order-history"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="h-8 w-8 bg-indigo-50 text-indigo-650 rounded-lg flex items-center justify-center"><History className="h-4 w-4" /></span>
                            <span className="text-[12px] font-black text-slate-700">
                              {appLang === "bn" ? "অর্ডার হিস্ট্রি (History)" : "Order History"}
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-400 font-bold mr-1">{orders.length}টি সম্পন্ন</span>
                          <ChevronRight className="h-4.5 w-4.5 text-slate-300 group-hover:text-slate-500 transition-transform" />
                        </div>

                        {/* Coupon */}
                        <div 
                          onClick={() => setSubPage("coupon")}
                          className="flex justify-between items-center p-3 hover:bg-slate-50 cursor-pointer transition group"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="h-8 w-8 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center"><Ticket className="h-4 w-4" /></span>
                            <span className="text-[12px] font-black text-slate-700">সক্রিয় কুপন কোড (Coupons)</span>
                          </div>
                          <span className="text-[9px] bg-emerald-500 text-white font-bold px-1.5 py-0.2 rounded-full">৩টি অফার</span>
                          <ChevronRight className="h-4.5 w-4.5 text-slate-300 group-hover:text-slate-500 transition-transform" />
                        </div>
                      </div>
                    </div>

                    {/* ======================= BLOCK (2): PAYMENT & REWARDS BLOCK ======================= */}
                    <div className="space-y-2">
                      <h4 className="text-[10.5px] font-black text-slate-400 uppercase tracking-widest pl-1">ওয়ালেট ও পুরস্কার ভল্ট (Payment & Rewards)</h4>
                      
                      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden divide-y divide-slate-100">
                        {/* My Wallet */}
                        <div 
                          onClick={() => {
                            if (onOpenWallet) onOpenWallet();
                          }}
                          className="flex justify-between items-center p-3 hover:bg-slate-50 cursor-pointer transition group"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="h-8 w-8 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center"><Coins className="h-4 w-4" /></span>
                            <span className="text-[12px] font-black text-slate-700">আমার ক্যাশ ওয়ালেট (My Wallet)</span>
                          </div>
                          <ChevronRight className="h-4.5 w-4.5 text-slate-300 group-hover:text-slate-500 transition-transform" />
                        </div>

                        {/* Loyalty Points */}
                        <div 
                          onClick={() => setSubPage("loyalty_points")}
                          className="flex justify-between items-center p-3 hover:bg-slate-50 cursor-pointer transition group"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="h-8 w-8 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center"><Award className="h-4 w-4" /></span>
                            <span className="text-[12px] font-black text-slate-700">লয়ালটি পয়েন্টস (Loyalty Points)</span>
                          </div>
                          <span className="text-xs font-mono font-bold text-amber-600 mr-1">{loyaltyPoints} PTS</span>
                          <ChevronRight className="h-4.5 w-4.5 text-slate-300 group-hover:text-slate-500 transition-transform" />
                        </div>

                        {/* Refer & Earn */}
                        <div 
                          onClick={() => setSubPage("refer_earn")}
                          className="flex justify-between items-center p-3 hover:bg-slate-50 cursor-pointer transition group"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="h-8 w-8 bg-pink-50 text-pink-600 rounded-lg flex items-center justify-center"><Users className="h-4 w-4" /></span>
                            <span className="text-[12px] font-black text-slate-700">রেফার কোড ও আয় (Refer & Earn)</span>
                          </div>
                          <ChevronRight className="h-4.5 w-4.5 text-slate-300 group-hover:text-slate-500 transition-transform" />
                        </div>
                      </div>
                    </div>

                    {/* ======================= BLOCK (3): SUPPORT & POLICIES BLOCK ======================= */}
                    <div className="space-y-2">
                      <h4 className="text-[10.5px] font-black text-slate-400 uppercase tracking-widest pl-1">সহায়তা খাতা ও শর্তাবলী (Support & Policies)</h4>
                      
                      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden divide-y divide-slate-100">
                        {/* Live Chat */}
                        <div 
                          onClick={() => {
                            if (onOpenChat) onOpenChat();
                          }}
                          className="flex justify-between items-center p-3 hover:bg-slate-50 cursor-pointer transition group"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="h-8 w-8 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center"><MessageSquare className="h-4 w-4" /></span>
                            <span className="text-[12px] font-black text-slate-700">লাইভ চ্যাট সাপোর্ট (Live Chat AI)</span>
                          </div>
                          <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded">অনলাইন</span>
                          <ChevronRight className="h-4.5 w-4.5 text-slate-300 group-hover:text-slate-500 transition-transform" />
                        </div>

                        {/* Help & Support */}
                        <div 
                          onClick={() => setSubPage("help_support")}
                          className="flex justify-between items-center p-3 hover:bg-slate-50 cursor-pointer transition group"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="h-8 w-8 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center"><HelpCircle className="h-4 w-4" /></span>
                            <span className="text-[12px] font-black text-slate-700">হেল্প ডেস্ক এবং সাধারণ জিজ্ঞাসা</span>
                          </div>
                          <ChevronRight className="h-4.5 w-4.5 text-slate-300 group-hover:text-slate-500 transition-transform" />
                        </div>

                        {/* Terms & Conditions */}
                        <div 
                          onClick={() => setSubPage("terms")}
                          className="flex justify-between items-center p-3 hover:bg-slate-50 cursor-pointer transition group"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="h-8 w-8 bg-slate-50 text-slate-600 rounded-lg flex items-center justify-center"><FileText className="h-4 w-4" /></span>
                            <span className="text-[12px] font-black text-slate-700">ব্যবহারিক নিয়মাবলী (Terms & Conditions)</span>
                          </div>
                          <ChevronRight className="h-4.5 w-4.5 text-slate-300 group-hover:text-slate-500 transition-transform" />
                        </div>

                        {/* Privacy Policy */}
                        <div 
                          onClick={() => setSubPage("privacy")}
                          className="flex justify-between items-center p-3 hover:bg-slate-50 cursor-pointer transition group"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="h-8 w-8 bg-teal-50 text-teal-600 rounded-lg flex items-center justify-center"><ShieldCheck className="h-4 w-4" /></span>
                            <span className="text-[12px] font-black text-slate-700">তথ্য গোপনীয়তা নীতি (Privacy Policy)</span>
                          </div>
                          <ChevronRight className="h-4.5 w-4.5 text-slate-300 group-hover:text-slate-500 transition-transform" />
                        </div>

                        {/* Refund Policy */}
                        <div 
                          onClick={() => setSubPage("refund")}
                          className="flex justify-between items-center p-3 hover:bg-slate-50 cursor-pointer transition group"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="h-8 w-8 bg-rose-50 text-rose-600 rounded-lg flex items-center justify-center"><Scale className="h-4 w-4" /></span>
                            <span className="text-[12px] font-black text-slate-700">পণ্য ফেরত ও রিফান্ড পলিসি</span>
                          </div>
                          <ChevronRight className="h-4.5 w-4.5 text-slate-300 group-hover:text-slate-500 transition-transform" />
                        </div>
                      </div>
                    </div>

                    {/* ======================= BLOCK (4): OPPORTUNITIES & FOOTER ======================= */}
                    <div className="space-y-2 pt-1 pb-4">
                      <h4 className="text-[10.5px] font-black text-slate-400 uppercase tracking-widest pl-1">অন্যান্য সুবিধা এবং একাউন্ট (Opportunities)</h4>
                      
                      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden divide-y divide-slate-100">
                        {/* Join as Delivery Partner */}
                        <div 
                          onClick={() => setSubPage("join_partner")}
                          className="flex justify-between items-center p-3 hover:bg-slate-50 cursor-pointer transition group"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="h-8 w-8 bg-indigo-50 text-indigo-700 rounded-lg flex items-center justify-center"><Truck className="h-4 w-4" /></span>
                            <span className="text-[12px] font-black text-slate-700">ডেলিভারি দিতে চান? (Delivery Rider Hub)</span>
                          </div>
                          <ChevronRight className="h-4.5 w-4.5 text-slate-300 group-hover:text-slate-500 transition-transform" />
                        </div>

                        {/* Register as Vendor */}
                        <div 
                          onClick={() => setSubPage("register_vendor")}
                          className="flex justify-between items-center p-3 hover:bg-slate-50 cursor-pointer transition group"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="h-8 w-8 bg-amber-50 text-amber-700 rounded-lg flex items-center justify-center"><Building className="h-4 w-4" /></span>
                            <span className="text-[12px] font-black text-slate-700">ভেন্ডর এনরোলমেন্ট (Register Shop)</span>
                          </div>
                          <ChevronRight className="h-4.5 w-4.5 text-slate-300 group-hover:text-slate-500 transition-transform" />
                        </div>

                        {/* Log Out button */}
                        {isLoggedIn ? (
                          <div 
                            onClick={() => setSubPage("logout_confirm")}
                            className="flex justify-between items-center p-3 hover:bg-rose-50 text-rose-600 cursor-pointer transition group"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="h-8 w-8 bg-rose-100 text-rose-600 rounded-lg flex items-center justify-center"><LogOut className="h-4 w-4" /></span>
                              <span className="text-[12px] font-black text-rose-700">একাউন্ট থেকে লগ আউট (Log Out)</span>
                            </div>
                            <ChevronRight className="h-4.5 w-4.5 text-rose-300 group-hover:text-rose-500 transition-transform" />
                          </div>
                        ) : (
                          <div 
                            onClick={() => setSubPage("login")}
                            className="flex justify-between items-center p-3 hover:bg-indigo-50 text-indigo-600 cursor-pointer transition group"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="h-8 w-8 bg-indigo-150 text-indigo-600 rounded-lg flex items-center justify-center"><LogIn className="h-4 w-4" /></span>
                              <span className="text-[12px] font-black text-indigo-700">একাউন্টে পুনরায় লগ-ইন করুন</span>
                            </div>
                            <ChevronRight className="h-4.5 w-4.5 text-indigo-300 group-hover:text-indigo-500 transition-transform" />
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  /* ========================================================================================= */
                  /*                                     SUB PAGE VIEWS ROUTER                                 */
                  /* ========================================================================================= */
                  <motion.div
                    key={subPage}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ type: "spring", damping: 25, stiffness: 220 }}
                    className="p-4"
                  >
                    {/* Back header Button */}
                    <button
                      type="button"
                      onClick={() => setSubPage(null)}
                      className="px-3 py-1.5 bg-slate-200 hover:bg-slate-250 hover:text-slate-900 rounded-lg text-xs font-black text-slate-700 mb-4 inline-flex items-center gap-1 cursor-pointer transition-all active:scale-95 border border-slate-300/40"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>মেনুতে ফিরে যান</span>
                    </button>

                    {/* RENDER SPECIFIC SUB SCREEN DETAILS */}

                    {/* SUB: EDIT PROFILE */}
                    {subPage === "edit_profile" && (
                      <div className="space-y-4">
                        <div className="bg-white p-4.5 rounded-2xl border border-slate-200 space-y-3 shadow-inner">
                          <h4 className="text-xs uppercase font-extrabold text-slate-400 flex items-center gap-1">
                            <User className="h-4 w-4 text-indigo-600" />
                            <span>প্রোফাইল সংশোধন খাতা</span>
                          </h4>

                          <div className="space-y-3">
                            <div>
                              <label className="text-[10.5px] font-extrabold text-slate-500 block mb-1">পূর্ণাঙ্গ নাম (Full Name)</label>
                              <input
                                type="text"
                                value={userInfo.name}
                                onChange={(e) => {
                                  setUserInfo(prev => ({ ...prev, name: e.target.value }));
                                }}
                                className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-600 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 outline-none"
                              />
                            </div>

                            <div>
                              <label className="text-[10.5px] font-extrabold text-slate-500 block mb-1">সক্রিয় মোবাইল নম্বর</label>
                              <input
                                type="text"
                                value={userInfo.phone}
                                onChange={(e) => {
                                  setUserInfo(prev => ({ ...prev, phone: e.target.value }));
                                }}
                                className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-600 rounded-xl px-3 py-2 text-xs font-bold text-slate-850 outline-none"
                              />
                            </div>

                            <div>
                              <label className="text-[10.5px] font-extrabold text-slate-500 block mb-1">যোগাযোগের ইমেইল</label>
                              <input
                                type="email"
                                value={userInfo.email}
                                onChange={(e) => {
                                  setUserInfo(prev => ({ ...prev, email: e.target.value }));
                                }}
                                className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-600 rounded-xl px-3 py-2 text-xs font-bold text-slate-850 outline-none"
                              />
                            </div>

                            <div>
                              <label className="text-[10.5px] font-extrabold text-slate-500 block mb-1">জন্মতারিখ (D.O.B)</label>
                              <input
                                type="date"
                                value={userInfo.dob}
                                onChange={(e) => {
                                  setUserInfo(prev => ({ ...prev, dob: e.target.value }));
                                }}
                                className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-600 rounded-xl px-3 py-2 text-xs font-bold text-slate-855 outline-none"
                              />
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setUserInfo(prev => ({ ...prev, completeProgress: 100 }));
                              triggerToast("✓ প্রোফাইল বিবরণ সফলভাবে পরিবর্তন সেভ করা হয়েছে!");
                              setSubPage(null);
                            }}
                            className="mt-4 w-full bg-indigo-600 hover:bg-indigo-550 text-white font-bold py-2 px-4 rounded-xl text-xs transition duration-150 flex items-center justify-center gap-1 shrink-0 cursor-pointer shadow-md shadow-indigo-150"
                          >
                            <Save className="h-4 w-4" />
                            <span>পরিবর্তন সেভ করুন 💾</span>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* SUB: ADDRESS BOOK */}
                    {subPage === "address_book" && (
                      <div className="space-y-4">
                        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                          <h4 className="text-xs font-extrabold text-slate-400 flex items-center gap-1.5 uppercase">
                            <MapPin className="h-4 w-4 text-indigo-600 animate-bounce" />
                            <span>সংরক্ষিত সরবরাহ ঠিকানা খাতা</span>
                          </h4>

                          {addresses.length === 0 ? (
                            <p className="text-xs text-slate-400 p-4 text-center border rounded-xl bg-slate-50 border-dashed">কোন ঠিকানা সংরক্ষিত নেই।</p>
                          ) : (
                            <div className="space-y-2.5">
                              {addresses.map((adr) => (
                                <div key={adr.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex justify-between items-start gap-1">
                                  <div className="space-y-1">
                                    <span className="text-[10.5px] bg-indigo-100 text-indigo-800 font-extrabold px-1.8 py-0.2 rounded">{adr.tag}</span>
                                    <p className="text-xs text-slate-700 font-medium leading-relaxed pt-1">{adr.baddr}</p>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setAddresses(prev => prev.filter(item => item.id !== adr.id));
                                      triggerToast("✓ ঠিকানাটি সফলভাবে মুছে ফেলা হয়েছে");
                                    }}
                                    className="p-1 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-lg transition shrink-0 cursor-pointer"
                                    title="মুছে ফেলুন"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Add Address Manager form */}
                        <div className="bg-white p-4.5 rounded-2xl border border-slate-200.5 shadow-sm space-y-3">
                          <h4 className="text-xs font-extrabold text-slate-700 flex items-center gap-1">
                            <Plus className="h-4 w-4 text-indigo-600" />
                            <span>নতুন ঠিকানা সংরক্ষণ করুন</span>
                          </h4>

                          <div className="space-y-2.5">
                            <div>
                              <label className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">ঠিকানা ট্যাগ (Tag Name)</label>
                              <input
                                type="text"
                                value={newTag}
                                onChange={(e) => setNewTag(e.target.value)}
                                placeholder="উদা: বাসা, বাপের বাড়ি, শ্বশুর বাড়ি"
                                className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-600 rounded-xl p-2.5 text-xs outline-none"
                              />
                            </div>
                            <div>
                              <label className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">পূর্ণাঙ্গ ঠিকানা (Location Detail)</label>
                              <textarea
                                value={newBaddr}
                                onChange={(e) => setNewBaddr(e.target.value)}
                                placeholder="রোড, হাউজ নম্বর, মহল্লা বা ফ্ল্যাট নং এবং ল্যান্ডমার্কসহ লিখুন..."
                                className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-600 rounded-xl p-2.5 text-xs h-16 outline-none resize-none"
                              />
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              if (!newTag.trim() || !newBaddr.trim()) {
                                alert("অনুগ্রহ করে ট্যাগ এবং পুরো ঠিকানা প্রদান করুন!");
                                return;
                              }
                              setAddresses(prev => [
                                ...prev,
                                { id: String(Date.now()), tag: newTag.trim(), baddr: newBaddr.trim() }
                              ]);
                              setNewTag("");
                              setNewBaddr("");
                              triggerToast("✓ নতুন ঠিকানা সাকসেসফুলি অ্যাড্রেসবুক এ যুক্ত হয়েছে!");
                            }}
                            className="w-full bg-indigo-605 hover:bg-indigo-600 bg-indigo-600 hover:bg-indigo-550 text-white text-xs font-black py-2 rounded-xl transition cursor-pointer"
                          >
                            নতুন এড্রেস বুক-এ যুক্ত করুন 📍
                          </button>
                        </div>
                      </div>
                    )}

                    {/* SUB: WISHLIST */}
                    {subPage === "wishlist" && (
                      <div className="space-y-4">
                        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3.5">
                          <h4 className="text-xs uppercase font-extrabold text-slate-400 flex items-center gap-1.5">
                            <Heart className="h-4 w-4 text-red-500 fill-red-400" />
                            <span>আমার পছন্দের প্রোডাক্টস ও সার্ভিসেস</span>
                          </h4>

                          {wishlistItems.length === 0 ? (
                            <p className="text-xs text-slate-400 p-8 text-center border rounded-xl bg-slate-50 border-dashed">আপনার পছন্দের তালিকায় কোনো পণ্য নেই।</p>
                          ) : (
                            <div className="space-y-3">
                              {wishlistItems.map((item) => (
                                <div key={item.id} className="p-3 bg-slate-50/70 border rounded-xl flex items-center justify-between gap-2.5 hover:border-slate-350 transition">
                                  <div className="flex items-center gap-2.5">
                                    <div className="h-10 w-10 bg-white rounded-lg flex items-center justify-center text-lg shadow-xs select-none">
                                      {item.img}
                                    </div>
                                    <div>
                                      <h5 className="text-[11.5px] font-extrabold text-slate-800 leading-tight">{item.name}</h5>
                                      <div className="flex items-center gap-2 mt-1">
                                        <span className="text-[9px] bg-indigo-50 text-indigo-700 font-bold px-1.5 py-0.2 rounded">{item.category}</span>
                                        <span className="text-xs font-bold text-slate-900">৳{item.price}</span>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        triggerToast(`🛒 ${item.name} কার্টে যুক্ত করা হয়েছে!`);
                                      }}
                                      className="p-1 px-2.5 bg-indigo-600 hover:bg-indigo-550 text-white font-bold text-[10px] rounded-lg transition-all cursor-pointer active:scale-95"
                                    >
                                      কিনুন 🛒
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setWishlistItems(prev => prev.filter(i => i.id !== item.id));
                                        triggerToast("✓ উইশলিস্ট থেকে অনাকাঙ্ক্ষিত পণ্যটি বাদ দেওয়া হয়েছে", "info");
                                      }}
                                      className="p-1.5 hover:bg-rose-50 text-slate-400 hover:text-rose-500 rounded-lg transition cursor-pointer"
                                      title="ডিলিট করুন"
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* SUB: APP SETTINGS */}
                    {subPage === "settings" && (
                      <div className="space-y-4">
                        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                          <h4 className="text-xs font-extrabold text-slate-400 uppercase flex items-center gap-1.5">
                            <SettingsIcon className="h-4 w-4 text-indigo-600" />
                            <span>{appLang === "bn" ? "অ্যাপ্লিকেশন ও নোটিফিকেশন কনফিগারেশন" : "Application & Notification Configuration"}</span>
                          </h4>

                          <div className="space-y-4">
                            {/* Bilingual Language Selector */}
                            <div className="bg-gradient-to-r from-indigo-50 to-slate-50 p-3 rounded-2xl border border-indigo-100 flex flex-col gap-2.5">
                              <div className="flex justify-between items-center">
                                <h5 className="text-xs font-black text-indigo-950">
                                  {translations[appLang].selectLanguage}
                                </h5>
                                <span className="text-[9px] bg-indigo-150 text-indigo-700 px-1.5 py-0.2 rounded font-black uppercase">
                                  {appLang.toUpperCase()}
                                </span>
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                <button
                                  type="button"
                                  id="btn-lang-bn"
                                  onClick={() => changeLanguage("bn")}
                                  className={`py-2 text-xs font-extrabold rounded-xl border transition-all ${
                                    appLang === "bn"
                                      ? "bg-indigo-650 border-indigo-650 text-white shadow-sm"
                                      : "bg-white border-slate-200 hover:bg-slate-100 text-slate-700"
                                  }`}
                                >
                                  {translations[appLang].langBangla}
                                </button>
                                <button
                                  type="button"
                                  id="btn-lang-en"
                                  onClick={() => changeLanguage("en")}
                                  className={`py-2 text-xs font-extrabold rounded-xl border transition-all ${
                                    appLang === "en"
                                      ? "bg-indigo-650 border-indigo-650 text-white shadow-sm"
                                      : "bg-white border-slate-200 hover:bg-slate-100 text-slate-700"
                                  }`}
                                >
                                  {translations[appLang].langEnglish}
                                </button>
                              </div>
                            </div>

                            {/* Push Notice toggle */}
                            <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl border">
                              <div>
                                <h5 className="text-xs font-bold text-slate-800">রিয়েল-টাইম পুশ নোটিফিকেশন</h5>
                                <p className="text-[9.5px] text-slate-400 mt-0.5 font-bold">নতুন ঝটপট ডিসকাউন্ট ও ট্র্যাকিং এলার্ট</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => setSettings(prev => ({ ...prev, pushNotification: !prev.pushNotification }))}
                                className={`w-11 h-6 rounded-full p-0.5 transition duration-200 cursor-pointer focus:outline-none ${settings.pushNotification ? "bg-indigo-600" : "bg-slate-300"}`}
                              >
                                <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition duration-200 ${settings.pushNotification ? "translate-x-5" : ""}`} />
                              </button>
                            </div>

                            {/* Tracking Sound toggle */}
                            <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl border">
                              <div>
                                <h5 className="text-xs font-bold text-slate-800">ম্যাপ ট্র্যাকিং নোটিফিকেশন সাউন্ডস</h5>
                                <p className="text-[9.5px] text-slate-400 mt-0.5 font-bold">রাইডার ৫শ মিটারের ভেতর এলে সিগন্যাল বাজবে</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => setSettings(prev => ({ ...prev, trackingSound: !prev.trackingSound }))}
                                className={`w-11 h-6 rounded-full p-0.5 transition duration-200 cursor-pointer focus:outline-none ${settings.trackingSound ? "bg-indigo-600" : "bg-slate-300"}`}
                              >
                                <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition duration-200 ${settings.trackingSound ? "translate-x-5" : ""}`} />
                              </button>
                            </div>

                            {/* Email Receipt toggle */}
                            <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl border">
                              <div>
                                <h5 className="text-xs font-bold text-slate-800">ইমেইল পেমেন্ট মেমোর কপি</h5>
                                <p className="text-[9.5px] text-slate-400 mt-0.5 font-bold">প্রতিটি অর্ডার শেষে সরাসরি ইমেইলে ক্যাশ রিসিট পাঠানো</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => setSettings(prev => ({ ...prev, emailReceipt: !prev.emailReceipt }))}
                                className={`w-11 h-6 rounded-full p-0.5 transition duration-200 cursor-pointer focus:outline-none ${settings.emailReceipt ? "bg-indigo-600" : "bg-slate-300"}`}
                              >
                                <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition duration-200 ${settings.emailReceipt ? "translate-x-5" : ""}`} />
                              </button>
                            </div>

                            {/* 2-Factor Authentication toggle (Security2FA) */}
                            <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl border">
                              <div>
                                <h5 className="text-xs font-bold text-slate-800">দ্বি-স্তরের ওয়ালেট পেমেন্ট নিরাপত্তা (2FA)</h5>
                                <p className="text-[9.5px] text-slate-400 mt-0.5 font-bold">টাকা উঠানোর সময় মোবাইলে সুনির্দিষ্ট পিন বা ওটিপি ও অথরাইজেশন</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => setSettings(prev => ({ ...prev, security2FA: !prev.security2FA }))}
                                className={`w-11 h-6 rounded-full p-0.5 transition duration-200 cursor-pointer focus:outline-none ${settings.security2FA ? "bg-indigo-600" : "bg-slate-300"}`}
                              >
                                <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition duration-200 ${settings.security2FA ? "translate-x-5" : ""}`} />
                              </button>
                            </div>

                            {/* App Interface language select */}
                            <div className="bg-slate-50 p-2.5 rounded-xl border space-y-1.5">
                              <h5 className="text-xs font-bold text-slate-850">
                                {appLang === "bn" ? "অ্যাপের প্রধান ভাষা (Interface Language)" : "Primary Application Language"}
                              </h5>
                              <div className="grid grid-cols-2 gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    changeLanguage("bn");
                                    triggerToast("✓ অ্যাপ্লিকেশন ভাষা 'বাংলা' নির্বাচন করা হয়েছে");
                                  }}
                                  className={`py-1.5 px-3 font-extrabold text-[11px] rounded-lg border text-center transition-all cursor-pointer active:scale-95 ${
                                    appLang === "bn"
                                      ? "bg-indigo-600 text-white border-indigo-600"
                                      : "bg-white text-slate-700 border-slate-200"
                                  }`}
                                >
                                  বাংলা (Bangla Mode)
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    changeLanguage("en");
                                    triggerToast("✓ Language switched to English");
                                  }}
                                  className={`py-1.5 px-3 font-extrabold text-[11px] rounded-lg border text-center transition-all cursor-pointer active:scale-95 ${
                                    appLang === "en"
                                      ? "bg-indigo-600 text-white border-indigo-600"
                                      : "bg-white text-slate-700 border-slate-200"
                                  }`}
                                >
                                  English Panel
                                </button>
                              </div>
                            </div>

                          </div>
                        </div>
                      </div>
                    )}

                    {/* SUB: COUPOUN CODE */}
                    {subPage === "coupon" && (
                      <div className="space-y-4">
                        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3.5">
                          <h4 className="text-xs font-extrabold text-slate-400 uppercase flex items-center gap-1.5">
                            <Ticket className="h-4.5 w-4.5 text-indigo-600" />
                            <span>আমার সক্রিয় সুপার প্রমো কুপন</span>
                          </h4>

                          <div className="space-y-3">
                            {[
                              { code: "EKOTA50", desc: "🎉 ৫০% ক্যাশব্যাক সর্বোচ্চ ৳১৫০ পর্যন্ত (খাবার ও গালামাল)", expiry: "মাত্র ৭ ঘণ্টা বাকি", tc: "সর্বনিম্ন ৳২০০ শপিংয়ে কার্যকরী" },
                              { code: "FREESHIP", desc: "🛵 ফ্রি হোম ডেলিভারি অফার (সকল হোম সার্ভিসের জন্য)", expiry: "মে ৩০, ২০২৬", tc: "একটিভ ৩টি রেন্টাল অর্ডারে" },
                              { code: "GIGAFOOD", desc: "🍔 ফ্ল্যাট ৳৩০ ছাড় শুধু সরাসরি রেস্টুরেন্ট ফুড আইটেমে", expiry: "জুন ০২, ২০২৬", tc: "সর্বনিম্ন ৳৯৯ ফুড অর্ডারে" }
                            ].map((cp, idx) => (
                              <div key={idx} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 border-dashed relative overflow-hidden space-y-2">
                                <div className="absolute -top-3 -right-3 h-7 w-7 rounded-full bg-slate-50 border border-slate-200" />
                                <div className="absolute -bottom-3 -right-3 h-7 w-7 rounded-full bg-slate-50 border border-slate-200" />
                                
                                <div className="flex justify-between items-center">
                                  <span className="font-mono text-sm bg-indigo-100 border border-indigo-200 text-indigo-700 font-extrabold px-3 py-0.5 rounded-lg select-all">
                                    {cp.code}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleCopyCode(cp.code)}
                                    className="p-1.5 bg-indigo-600 hover:bg-indigo-550 text-white rounded-lg transition text-[9.5px] font-black flex items-center gap-1 cursor-pointer shadow-indigo-100/30"
                                  >
                                    <Copy className="h-3 w-3" />
                                    <span>কোড কপি</span>
                                  </button>
                                </div>
                                <p className="text-xs text-slate-800 font-bold">{cp.desc}</p>
                                <div className="flex justify-between items-center text-[9px] text-slate-400 pt-1.5 border-t">
                                  <span>{cp.tc}</span>
                                  <span className="text-red-500 font-bold flex items-center gap-0.5">⏰ {cp.expiry}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* SUB: LOYALTY POINTS */}
                    {subPage === "loyalty_points" && (
                      <div className="space-y-4">
                        <div className="bg-gradient-to-br from-indigo-950 to-indigo-850 text-white p-4.5 rounded-2xl border border-indigo-900 shadow-md flex items-center justify-between relative overflow-hidden">
                          <div className="absolute right-0 bottom-0 opacity-10 text-8xl font-black">🎁</div>
                          <div className="space-y-1 z-10">
                            <p className="text-[10px] text-indigo-200 uppercase font-black tracking-widest leading-none">আমার অর্জিত পয়েন্ট</p>
                            <h4 className="text-2xl font-display font-black text-amber-400 flex items-center gap-1.5">
                              {loyaltyPoints}
                              <span className="text-[10.5px] text-white bg-indigo-700/60 px-2 py-0.5 rounded-full border border-indigo-500">স্ট্যাটাস: গোল্ড</span>
                            </h4>
                            <p className="text-[10px] text-indigo-200">১টি সফল অর্ডারে ১০ লয়ালটি পয়েন্ট যোগ হয়</p>
                          </div>
                          
                          <button
                            type="button"
                            onClick={() => triggerToast("✓ পয়েন্ট হিসাব ড্যাশবোর্ড আপডেট")}
                            className="bg-indigo-600 hover:bg-indigo-500 p-2 text-white rounded-xl text-xs font-bold transition shrink-0 border border-indigo-400/20 active:scale-95 cursor-pointer"
                          >
                            <RefreshCw className="h-4 w-4" />
                          </button>
                        </div>

                        {/* Redeem Items list */}
                        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3.5">
                          <h4 className="text-xs uppercase font-extrabold text-slate-400 flex items-center gap-1">
                            <Award className="h-4.5 w-4.5 text-indigo-600" />
                            <span>রিওয়ার্ড ক্লেম করার সুযোগ</span>
                          </h4>

                          <div className="space-y-2.5">
                            {[
                              { points: 500, label: "৳৫০ ওয়ালেট ব্যালেন্স রিচার্জ", gift: "৳৫০ ইনস্ট্যান্ট ব্যালেন্স" },
                              { points: 1000, label: "৳১০০ ওয়ালেট ব্যালেন্স রিচার্জ", gift: "৳১০০ ইনস্ট্যান্ট ব্যালেন্স" },
                              { points: 100, label: "৩টি ফ্রি হোম ডেলিভারি টোকেন", gift: "ফ্রি কুপন ডেলিভারি" }
                            ].map((rw, i) => {
                              const disabled = loyaltyPoints < rw.points;
                              return (
                                <div key={i} className={`p-3 rounded-xl border flex justify-between items-center gap-2.5 ${disabled ? "bg-slate-50 border-slate-150 opacity-70" : "bg-white border-slate-200 hover:border-slate-300"}`}>
                                  <div>
                                    <h5 className="text-xs font-bold text-slate-800 leading-tight">{rw.label}</h5>
                                    <p className="text-[9.5px] text-slate-400 mt-1 font-bold">পয়েন্ট প্রয়োজন: <strong className="text-amber-600">{rw.points} pts</strong></p>
                                  </div>
                                  <button
                                    type="button"
                                    disabled={disabled}
                                    onClick={() => {
                                      setLoyaltyPoints(prev => prev - rw.points);
                                      triggerToast(`✓ সফল হয়েছে! অনুগ্রহ করে আপনার ব্যালেন্স বা অফার কুপন সেকশন চেক করুন!`);
                                    }}
                                    className={`px-3 py-1.5 font-bold text-[10.5px] rounded-lg transition-all border shrink-0 cursor-pointer ${
                                      disabled 
                                        ? "bg-slate-200 text-slate-400 border-slate-200 cursor-not-allowed" 
                                        : "bg-indigo-600 hover:bg-indigo-550 text-white border-indigo-700 hover:shadow-sm"
                                    }`}
                                  >
                                    ক্লেম করুন
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* SUB: REFER & EARN */}
                    {subPage === "refer_earn" && (
                      <div className="space-y-4">
                        <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl shadow-xs text-center space-y-2.5">
                          <p className="text-[11px] text-amber-800 font-extrabold leading-relaxed uppercase tracking-wider">👫 বন্ধুদের আমন্ত্রণ জানান এবং টাকা কামান</p>
                          <h4 className="text-[13.5px] font-black text-slate-900 leading-snug">আপনার বন্ধু একতা সুপার অ্যাপে বুকিং করলেই আপনি পাবেন ৳১০০ সরাসরি ওয়ালেটে!</h4>
                        </div>

                        {/* Promo Referral code trigger copy */}
                        <div className="bg-white p-4.5 rounded-2xl border border-slate-200 shadow-sm text-center space-y-3.5">
                          <p className="text-[10px] text-slate-400 font-extrabold uppercase">আপনার ব্যক্তিগত রেফারাল কুপন কোড</p>
                          
                          <div className="p-3 bg-slate-50 border rounded-2xl border-dashed font-mono font-black text-lg text-indigo-700 tracking-widest relative select-all flex items-center justify-center gap-2">
                            <span>EKOTA-HRIDOY-99</span>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleCopyCode("EKOTA-HRIDOY-99")}
                            className="w-full bg-indigo-600 hover:bg-indigo-550 text-white font-black py-2.5 rounded-xl text-xs transition duration-150 flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-indigo-150"
                          >
                            <Share2 className="h-4 w-4" />
                            <span>রেফার লিংক ও কোড কপি করুন</span>
                          </button>
                        </div>

                        {/* Referral history tracker */}
                        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                          <h4 className="text-xs font-bold text-slate-400 uppercase">সাফল্য তালিকা</h4>
                          <div className="space-y-2 divider-y divide-slate-100">
                            {[
                              { name: "সোহেল রানা", code: "১ ঘণ্টা আগে", reward: "৳১০০ অর্জিত", success: true },
                              { name: "এম. এ. তানভীর", code: "মে ২৪, ২০২৬", reward: "৳১০০ অর্জিত", success: true },
                              { name: "নাহিদুল মির্জা", code: "মে ২২, ২০২৬", reward: "পেন্ডিং (অপেক্ষা করুন)", success: false }
                            ].map((ref, idx) => (
                              <div key={idx} className="flex justify-between items-center text-xs py-1">
                                <div>
                                  <p className="font-bold text-slate-800">{ref.name}</p>
                                  <span className="text-[9.5px] text-slate-400">{ref.code}</span>
                                </div>
                                <span className={`text-[10.5px] font-bold ${ref.success ? "text-emerald-600" : "text-amber-600"}`}>{ref.reward}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* SUB: HELP & SUPPORT */}
                    {subPage === "help_support" && (
                      <div className="space-y-4">
                        {/* FAQ Dropdown lists */}
                        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3.5">
                          <h4 className="text-xs uppercase font-extrabold text-slate-400 flex items-center gap-1.5">
                            <HelpCircle className="h-4.5 w-4.5 text-indigo-600" />
                            <span>প্রায়শই জিজ্ঞাসিত উত্তর ও সমাধান</span>
                          </h4>

                          <div className="space-y-2">
                            {[
                              { q: "১. আমি কীভাবে কুপন ডিসকাউন্ট ব্যবহার করব?", a: "আপনার পছন্দমতো প্রোডাক্ট কার্টে যোগ করুন। চেকআউট করার পূর্বে কুপন টেক্সট ফিল্ডে কুপন কোড লিখে 'প্রয়োগ করুন' এ ক্লিক করুন।" },
                              { q: "২. রেন্টাল কার বুকিং বাতিল করা সম্ভব কি?", a: "হ্যাঁ, আপনার ট্রিপ শুরু হওয়ার সুনির্দিষ্ট ৩০ মিনিট পূর্বে বিনা চার্জে বুকিং বাতিল করে সম্পূর্ণ টাকা ওয়ালেটে ফেরত পেতে পারেন।" },
                              { q: "৩. পেমেন্ট রিফান্ড পেতে কত সময় লাগে?", a: "পদ্ধতিগত ত্রুটি বা ক্ষতিগ্রস্ত পণ্য ডেলিভারির ক্ষেত্রে আবেদন মূল্যায়নের পর ১ ঘণ্টার মধ্যে আপনার ওয়ালেট ব্যালেন্স ইনস্ট্যান্ট রিফান্ড করা হয়।" },
                              { q: "৪. টেকনিশিয়ান ফি কি অগ্রিম পরিশোধ করতে হবে?", a: "কখনোই নয়। আমাদের অ্যাপের মাধ্যমে বা ভেরিফাইড টেকনিশিয়ানের কাজ শেষ হওয়ার পর ক্যাশ অথবা ওয়ালেট ব্যালেন্স পরিশোধযোগ্য।" }
                            ].map((faq, i) => {
                              const isOpen = expandedFaq === i;
                              return (
                                <div key={i} className="border-b border-slate-100 pb-2">
                                  <button
                                    type="button"
                                    onClick={() => setExpandedFaq(isOpen ? null : i)}
                                    className="w-full text-left font-black text-slate-750 text-xs py-1.5 flex justify-between items-center hover:text-indigo-600 selection:bg-indigo-50 focus:outline-none"
                                  >
                                    <span>{faq.q}</span>
                                    <span className="text-indigo-600">{isOpen ? "-" : "+"}</span>
                                  </button>
                                  {isOpen && (
                                    <p className="text-[11px] text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-150 leading-relaxed transition mt-1">
                                      {faq.a}
                                    </p>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Support Desk form submission */}
                        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                          <h4 className="text-xs font-bold text-slate-700 flex items-center gap-1">
                            <Send className="h-4 w-4 text-indigo-600" />
                            <span>সাপোর্ট ডেস্ক টিকিট তৈরি করুন</span>
                          </h4>

                          <div className="space-y-2">
                            <textarea
                              placeholder="আপনার অভিযোগ, প্রশ্ন বা বুকিং সংক্রান্ত যেকোনো ত্রুটি বিস্তারিত খুলে লিখুন..."
                              className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-600 rounded-xl p-3 text-xs h-20 outline-none resize-none"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                triggerToast("✓ চমৎকার! আপনার দাবি ও সাহায্য টিকিট সফলভাবে ওপেন করা হয়েছে। প্রতিনিধি রিং ব্যাক করবেন।");
                                setSubPage(null);
                              }}
                              className="w-full bg-indigo-600 hover:bg-indigo-550 text-white text-xs font-black py-2.2 rounded-xl transition cursor-pointer"
                            >
                              টিকিট সাবমিট করুন 🚀
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* SUB: TERMS & CONDITIONS */}
                    {subPage === "terms" && (
                      <div className="space-y-4">
                        <div className="bg-white p-4.5 rounded-2xl border border-slate-200 text-xs space-y-3 shadow-inner max-h-[360px] overflow-y-auto leading-relaxed text-slate-600">
                          <h4 className="text-[12.5px] font-black text-slate-800 flex items-center gap-1 mb-2">
                            <FileText className="h-4.5 w-4.5 text-indigo-600" />
                            <span>ব্যবহারিক শর্তাবলী ও নিয়মনীতি</span>
                          </h4>

                          <p>একতা সুপার অ্যাপ বা আমাদের রিলেটেড পার্টনার ডিস্ট্রিবিউশন ব্যবহারের পূর্বে অনুগ্রহ করে শর্তাদি মনোযোগ দিয়ে পড়ুন।</p>
                          
                          <p className="font-bold text-slate-700 pt-1.5">১. বুকিং ও পেমেন্ট ক্লিয়ারিং:</p>
                          <p>আমাদের যেকোনো সার্ভিস, খাবার বা পণ্য অর্ডার করার শেষ পদক্ষেপে ওয়ালেট অথবা অফলাইন ক্যাশ মেথড সিলেক্ট করতে হবে। ভেন্ডর ও কুরিয়ার ফি এবং প্রমোশনাল কুপন ডিসকাউন্ট চূড়ান্ত বুকিং এ সংযুক্ত থাকে।</p>
                          
                          <p className="font-bold text-slate-700 pt-1.5">২. জিপিএস লোকেশন ট্র্যাকিং অনুমোদন:</p>
                          <p>ডেলিভারি পার্টনার রাইডার ও গাড়ির সঠিক গতিপথ এবং ইটিএ (ETA) নির্নয়ের নিমিত্তে আপনার মোবাইল কিংবা ব্রাউজার জিপিএস অ্যাক্সেস ও ফ্রেম পারমিশন নেওয়া হয়ে থাকে।</p>

                          <p className="font-bold text-slate-700 pt-1.5">৩. ব্যবহারকারীর আইনি দায়িত্বাবলি:</p>
                          <p>কোনো প্রকার ভুয়া তথ্য বা অসামাজিক কার্যক্রম অ্যাপের কোনো মডিউলে (যেমন: ভেন্ডর রেজিস্ট্রেশন বা মিথ্যা ডেলিভারি ক্লেইম) পরিলক্ষিত হলে একতা এক্সপ্রেস বিনা নোটিশে অ্যাকাউন্ট ব্লক করার ক্ষমতা রাখে।</p>
                          
                          <div className="bg-slate-50 p-2 rounded-lg border text-[10px] text-slate-400 mt-4">
                            * কাস্টমার রিলেশন ডিপার্টমেন্ট কর্তৃক সংশোধিত: মে ২০২৬
                          </div>
                        </div>
                      </div>
                    )}

                    {/* SUB: PRIVACY POLICY */}
                    {subPage === "privacy" && (
                      <div className="space-y-4">
                        <div className="bg-white p-4.5 rounded-2xl border border-slate-200 text-xs space-y-3 leading-relaxed text-slate-600">
                          <h4 className="text-[12.5px] font-black text-slate-800 flex items-center gap-1">
                            <ShieldCheck className="h-4.5 w-4.5 text-teal-600" />
                            <span>তথ্য নিরাপত্তা ও গোপনীয়তা নীতি</span>
                          </h4>

                          <p>একতা সুপার অ্যাপ আপনার ব্যক্তিগত তথ্যের গোপনীয়তা হান্ড্রেড পার্সেন্ট নিশ্চিত করতে সর্বোচ্চ কারিগরি ডাটাব্যাস সুরক্ষা ব্যবস্থা রাখে।</p>
                          
                          <p><strong>১. সংগৃহীত উপাত্ত:</strong> আমরা আপনার নাম, ভেরিফাইড মোবাইল নম্বর, কাস্টমার জিমেইল আইডি, এবং ডেলিভারি সুনির্দিষ্ট ঠিকানা সংরক্ষণ করি যা খাবার ও টেকনিশিয়ান সার্ভিসিং এর জন্য ব্যবহার করা হয়।</p>
                          <p><strong>২. ওটিপি ও পেমেন্ট সিকিউরিটি:</strong> আপনার পিন ও ওয়ালেট লেনদেনের হিসাব ডাটাবেজ এ এনক্রিপ্টেড থাকে এবং তৃতীয় কোনো পক্ষের নিকট আপনার তথ্য কেনা বা বেচা কঠোরভাবে নিষিদ্ধ।</p>
                        </div>
                      </div>
                    )}

                    {/* SUB: REFUND POLICY */}
                    {subPage === "refund" && (
                      <div className="space-y-4">
                        <div className="bg-white p-4.5 rounded-2xl border border-slate-200 text-xs space-y-3 leading-relaxed text-slate-600">
                          <h4 className="text-[12.5px] font-black text-slate-800 flex items-center gap-1">
                            <Scale className="h-4.5 w-4.5 text-rose-600" />
                            <span>সামঞ্জস্যপূর্ণ রিফান্ড ও রিটার্ন নীতি</span>
                          </h4>

                          <div className="bg-rose-50 border border-rose-100 p-3 rounded-xl text-rose-700 text-[11px] font-bold">
                            📦 ক্ষতিগ্রস্ত বা ভুল প্রোডাক্ট ও ঠান্ডা খাবার হস্তান্তরের ২৪ ঘণ্টার মধ্যে ১০০% রিফান্ড যোগ্য!
                          </div>

                          <p><strong>রিফান্ড দাবি পদ্ধতি:</strong> প্রোফাইল ড্রয়ারের "Help & Support" সেকশন এ গিয়ে অর্ডার নম্বর উল্লেখপূর্বক আমাদের কাছে টিকিট জমা দিন। ৪ ঘণ্টার মধ্যে তদন্ত শেষে রিফান্ড টাকা কাস্টমারের ওয়ালেটে ফেরত দেওয়া হবে।</p>
                        </div>
                      </div>
                    )}

                    {/* SUB: JOIN AS DELIVERY PARTNER */}
                    {subPage === "join_partner" && (
                      <div className="space-y-4">
                        <div className="bg-white p-4.5 rounded-2xl border border-slate-200 shadow-sm space-y-3.5">
                          <h4 className="text-xs font-extrabold text-slate-400 uppercase flex items-center gap-1.5">
                            <Truck className="h-4.5 w-4.5 text-indigo-600" />
                            <span>ডেলিভারি পার্টনার আবেদন ফরম</span>
                          </h4>

                          <div className="space-y-3">
                            <div>
                              <label className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">ড্রাইভিং লাইসেন্স নম্বর (বা NID)</label>
                              <input type="text" placeholder="উদা: DL-8728512-DHAKA" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs outline-none" />
                            </div>

                            <div>
                              <label className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">ডেলিভারি যানবাহন প্রকার</label>
                              <select className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs outline-none font-bold">
                                <option>🏍️ মোটরসাইকেল (Motorcycle)</option>
                                <option>🚲 বাইসাইকেল (Bicycle)</option>
                                <option>🛺 সিএনজি অটোরিকশা</option>
                                <option>🚶 পায়ে হেঁটে ডেলিভারি</option>
                              </select>
                            </div>

                            <div>
                              <label className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">পছন্দসই ডেলিভারি জোন</label>
                              <select className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs outline-none font-bold">
                                <option>গুলশান, বনানী ও বারিধারা</option>
                                <option>ধানমন্ডি ও কার্জন হল এরিয়া</option>
                                <option>উত্তরা ও এয়ারপোর্ট জোন</option>
                                <option>মিরপুর ৩-১০ অঞ্চল</option>
                              </select>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                triggerToast("✓ কুইক আবেদন সফল! আমাদের ডেলিভারি টিম শীঘ্রই যাচাই পূর্বক কল দেবে।");
                                setSubPage(null);
                              }}
                              className="w-full bg-indigo-600 hover:bg-indigo-550 text-white font-black py-2.5 rounded-xl text-xs transition duration-150 flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                            >
                              আবেদন সাবমিট করুন 🏍️
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* SUB: REGISTER AS VENDOR */}
                    {subPage === "register_vendor" && (
                      <div className="space-y-4">
                        <div className="bg-white p-4.5 rounded-2xl border border-slate-200 shadow-sm space-y-3.5">
                          <h4 className="text-xs font-extrabold text-slate-400 uppercase flex items-center gap-1.5">
                            <Building className="h-4.5 w-4.5 text-amber-600" />
                            <span>নতুন মার্চেন্ট/হ্যাব রেজিস্ট্রেশন দোকান</span>
                          </h4>

                          <div className="space-y-3">
                            <div>
                              <label className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">মার্চেন্ট বা রেস্টুরেন্টের নাম</label>
                              <input type="text" placeholder="উদা: বনানী স্পাইসি ফিউশন রেস্টুরেন্ট" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs outline-none" />
                            </div>

                            <div>
                              <label className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">ব্যবসায়িক ক্যাটাগরি</label>
                              <select className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs outline-none font-bold">
                                <option>🍔 ফুড ও রেস্টুরেন্ট (Restaurant)</option>
                                <option>🏪 গ্রোসারি ও সুপার শপ (Grocery)</option>
                                <option>💊 ফার্মেসি ও মেডিসিন (Apothecary)</option>
                                <option>👕 লাইফস্টাইল ও ফেস্টিভাল ফ্যাশন</option>
                              </select>
                            </div>

                            <div>
                              <label className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">ট্রেড লাইসেন্স বা ব্যবসা টিন (TIN)</label>
                              <input type="text" placeholder="উদা: TRID-8373-DHAKA" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs outline-none" />
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                triggerToast("✓ শপ ভেরিফিকেশন সেশন এ সংযুক্ত হয়েছে! ১ কার্যদিবসে ড্যাশবোর্ড কোড পাবেন।");
                                setSubPage(null);
                              }}
                              className="w-full bg-indigo-600 hover:bg-indigo-550 text-white font-black py-2.5 rounded-xl text-xs transition duration-150 flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                            >
                              রজিস্টার করুন 🏬
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* SUB: LOGIN SIMULATION SCREEN */}
                    {subPage === "login" && (
                      <div className="space-y-4">
                        <div className="bg-white p-4.5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                          <div className="text-center space-y-1">
                            <h4 className="text-sm font-black text-slate-800">নিরাপদ একাউন্টে প্রবেশ করুন</h4>
                            <p className="text-[10.5px] text-slate-400">ওয়ান-টাইম ওটিপি সিমুলেটর দ্বারা ১ ক্লিকে লগইন</p>
                          </div>

                          {loginStep === 1 ? (
                            <div className="space-y-3.5">
                              <div>
                                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">কাস্টমার মোবাইল নম্বর</label>
                                <input
                                  type="text"
                                  value={loginPhone}
                                  onChange={(e) => setLoginPhone(e.target.value)}
                                  placeholder="+৮৮০ ১৮৭৩-৩৪৫৬৭২"
                                  className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-600 rounded-xl p-2.5 text-xs font-bold font-mono outline-none"
                                />
                              </div>

                              <button
                                type="button"
                                onClick={() => {
                                  if (!loginPhone.trim()) {
                                    alert("অনুগ্রহ করে মোবাইল নম্বর প্রদান করুন!");
                                    return;
                                  }
                                  setLoginStep(2);
                                  triggerToast("💬 OTP কোড পাঠানো হয়েছে! (সিমুলেটেড কোড: '১২৩৪')", "info");
                                }}
                                className="w-full bg-indigo-600 hover:bg-indigo-550 text-white text-xs font-black py-2.5 rounded-xl shadow-md cursor-pointer"
                              >
                                ওটিপি কোড পাঠান 💬
                              </button>
                            </div>
                          ) : (
                            <div className="space-y-3.5">
                              <div>
                                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">৪-ডিজিট সিকিউরিটি ওটিপি কোড</label>
                                <input
                                  type="text"
                                  value={loginOTP}
                                  onChange={(e) => setLoginOTP(e.target.value)}
                                  placeholder="সিমুলেটর কোড: ১২৩৪ প্রবেশ করুন"
                                  maxLength={4}
                                  className="w-full text-center bg-slate-50 border border-slate-200 focus:border-indigo-600 rounded-xl p-2.5 text-base font-bold font-mono outline-none tracking-widest"
                                />
                              </div>

                              <button
                                type="button"
                                onClick={() => {
                                  if (loginOTP !== "1234" && loginOTP !== "১২৩৪") {
                                    alert("ভুল ওটিপি! অনুগ্রহ করে '১২৩৪' প্রবেশ করুন।");
                                    return;
                                  }
                                  setIsLoggedIn(true);
                                  setUserInfo(prev => ({
                                    ...prev,
                                    phone: loginPhone || prev.phone
                                  }));
                                  setLoginStep(1);
                                  setLoginPhone("");
                                  setLoginOTP("");
                                  triggerToast("🎉 মোঃ হৃদয় মিয়া হিসেবে সফলভাবে লগইন সম্পন্ন হয়েছে!");
                                  setSubPage(null);
                                }}
                                className="w-full bg-indigo-600 hover:bg-indigo-550 text-white text-xs font-black py-2.5 rounded-xl shadow-md cursor-pointer animate-bounce"
                              >
                                একাউন্ট লগইন সম্পন্ন করুন 🔓
                              </button>

                              <button
                                type="button"
                                onClick={() => setLoginStep(1)}
                                className="w-full underline text-xs text-slate-400 text-center block cursor-pointer"
                              >
                                মোবাইল নম্বর পরিবর্তন করুন
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* SUB: ORDER HISTORY */}
                    {subPage === "order_history" && (
                      <div className="space-y-4">
                        <div className="bg-gradient-to-br from-indigo-50 to-slate-50 border border-slate-200 rounded-3xl p-5 shadow-xs relative overflow-hidden">
                          <div className="absolute right-3 bottom-0.5 opacity-10 pointer-events-none text-4xl">📦</div>
                          <h4 className="text-sm font-black text-slate-850 flex items-center gap-1.5 text-indigo-950">
                            {translations[appLang].orderHistoryTitle}
                          </h4>
                          <p className="text-[10.5px] text-slate-500 font-bold mt-1">
                            {translations[appLang].orderHistoryDesc}
                          </p>
                        </div>

                        {orders.length === 0 ? (
                          <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-slate-400 text-xs shadow-xs">
                            {translations[appLang].noOrders}
                          </div>
                        ) : (
                          <div className="space-y-3.5">
                            {orders.map((ord) => {
                              const isDelivered = ord.status === "ডেলিভারি সম্পন্ন" || ord.status === "Delivered";
                              const label = orderLabels[ord.id];

                              const colorMap: Record<string, string> = {
                                indigo: "bg-indigo-50 text-indigo-750 border-indigo-150",
                                emerald: "bg-emerald-50 text-emerald-750 border-emerald-150",
                                rose: "bg-rose-50 text-rose-750 border-rose-150",
                                amber: "bg-amber-50 text-amber-750 border-amber-150",
                                purple: "bg-purple-50 text-purple-750 border-purple-150",
                                blue: "bg-blue-50 text-blue-750 border-blue-150",
                              };

                              return (
                                <div 
                                  key={ord.id} 
                                  className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-indigo-300 hover:shadow-md transition duration-300 space-y-3"
                                >
                                  <div className="flex justify-between items-start text-xs">
                                    <div className="space-y-1 flex-1">
                                      <span className="font-extrabold text-slate-800 block text-[11.5px]">
                                        {translations[appLang].orderNumber}: #{ord.id}
                                      </span>
                                      <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
                                        📅 {ord.date || "25-05-2026 18:20"}
                                      </span>
                                      
                                      {label && (
                                        <div className="pt-1 select-none animate-fade-in">
                                          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[8.5px] font-black border uppercase shadow-xs ${colorMap[label.color] || colorMap.indigo}`}>
                                            <Bookmark className="h-2.5 w-2.5 animate-pulse" />
                                            <span>{label.text}</span>
                                          </span>
                                        </div>
                                      )}
                                    </div>
                                    <span className={`px-2.5 py-1 rounded-lg font-black text-[9px] border uppercase shrink-0 tracking-wider ${
                                      isDelivered 
                                        ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                                        : "bg-indigo-50 text-indigo-700 border-indigo-100 animate-pulse"
                                    }`}>
                                      {ord.status}
                                    </span>
                                  </div>

                                  <div className="flex justify-between items-center pt-3 border-t border-slate-100/80 text-xs font-semibold flex-wrap gap-2">
                                    <div className="text-slate-500 text-[10px] flex items-center gap-1">
                                      <span>{translations[appLang].totalCost}:</span>
                                      <strong className="text-indigo-600 text-[13px] font-sans font-extrabold">৳{ord.totalAmount}</strong>
                                    </div>
                                    
                                    <div className="flex items-center gap-1.5 ml-auto">
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setEditingLabelOrderId(ord.id);
                                          setCustomLabelText(label?.text || "");
                                          setSelectedLabelColor(label?.color || "indigo");
                                        }}
                                        className="text-[9.5px] bg-slate-50 hover:bg-slate-100 text-slate-600 font-extrabold px-2.5 py-1.5 rounded-xl border border-slate-200 transition cursor-pointer flex items-center gap-1 active:scale-95"
                                      >
                                        <Tag className="h-3 w-3 text-slate-500" />
                                        <span>{label ? (appLang === "bn" ? "লেবেল এডিট" : "Edit Label") : (appLang === "bn" ? "লেবেল দিন" : "Add Label")}</span>
                                      </button>

                                      <button
                                        type="button"
                                        onClick={() => setSelectedHistoryOrder(ord)}
                                        className="text-[9.5px] bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-extrabold px-3 py-1.5 rounded-xl border border-indigo-100/50 transition cursor-pointer flex items-center gap-1 active:scale-95"
                                      >
                                        <span>{translations[appLang].viewDetails}</span>
                                      </button>
                                    </div>
                                  </div>

                                  {/* Custom Label Inline Editor Container */}
                                  {editingLabelOrderId === ord.id && (
                                    <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5 space-y-3 mt-2 animate-fade-in text-xs">
                                      <div className="flex justify-between items-center pb-1.5 border-b border-slate-200">
                                        <span className="text-[9.5px] text-slate-500 font-black uppercase tracking-wider flex items-center gap-1">
                                          <Tag className="h-3 w-3 text-indigo-600" />
                                          <span>{appLang === "bn" ? "অর্ডারে কাস্টম লেবেল যুক্ত করুন" : "Configure Custom Label"}</span>
                                        </span>
                                        <button 
                                          type="button" 
                                          onClick={() => setEditingLabelOrderId(null)}
                                          className="text-[10px] text-rose-500 font-bold bg-rose-50 h-5 w-5 rounded-full flex items-center justify-center cursor-pointer active:scale-95 transition"
                                        >
                                          ✕
                                        </button>
                                      </div>

                                      <div className="space-y-2.5">
                                        <input
                                          type="text"
                                          maxLength={16}
                                          placeholder={appLang === "bn" ? "যেমন: উপহার, মেস, নিজস্ব" : "e.g. Gift, Personal, Groceries"}
                                          value={customLabelText}
                                          onChange={(e) => setCustomLabelText(e.target.value)}
                                          className="w-full bg-white border border-slate-250 px-3 py-2 rounded-xl text-xs font-bold outline-none focus:ring-2 focus:ring-indigo-550"
                                        />

                                        <div className="flex items-center gap-1.5 flex-wrap">
                                          <span className="text-[8.5px] text-slate-400 font-black uppercase mr-1">{appLang === "bn" ? "রঙ" : "Color"}:</span>
                                          {Object.keys(colorMap).map((color) => {
                                            const isChosen = selectedLabelColor === color;
                                            const circleBg = {
                                              indigo: "bg-indigo-500",
                                              emerald: "bg-emerald-500",
                                              rose: "bg-rose-500",
                                              amber: "bg-amber-500",
                                              purple: "bg-purple-500",
                                              blue: "bg-blue-500",
                                            }[color];

                                            return (
                                              <button
                                                key={color}
                                                type="button"
                                                onClick={() => setSelectedLabelColor(color)}
                                                className={`h-5 w-5 rounded-full ${circleBg} flex items-center justify-center cursor-pointer transition relative hover:scale-110 active:scale-90 ${
                                                  isChosen ? "ring-2 ring-slate-800 ring-offset-1" : ""
                                                }`}
                                              >
                                                {isChosen && <Check className="h-2.5 w-2.5 text-white font-black" />}
                                              </button>
                                            );
                                          })}
                                        </div>

                                        <div className="flex gap-2 justify-end pt-1">
                                          {label && (
                                            <button
                                              type="button"
                                              onClick={() => saveOrderLabel(ord.id, "", "")}
                                              className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg text-[10px] font-extrabold cursor-pointer transition active:scale-95 border border-rose-100/50"
                                            >
                                              {appLang === "bn" ? "অপসারণ" : "Remove"}
                                            </button>
                                          )}
                                          <button
                                            type="button"
                                            onClick={() => saveOrderLabel(ord.id, customLabelText, selectedLabelColor)}
                                            className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[10px] font-black cursor-pointer shadow-xs transition active:scale-95 flex items-center gap-1"
                                          >
                                            <Check className="h-3 w-3" />
                                            <span>{appLang === "bn" ? "সংরক্ষণ" : "Save Label"}</span>
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {/* Order Detail Modal Modal Container */}
                        <AnimatePresence>
                          {selectedHistoryOrder && (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-[9999] p-4"
                            >
                              <motion.div
                                initial={{ scale: 0.95, y: 15 }}
                                animate={{ scale: 1, y: 0 }}
                                exit={{ scale: 0.95, y: 15 }}
                                className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-sm w-full p-5 space-y-4 relative"
                              >
                                <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                                  <h3 className="text-xs font-black text-slate-900 flex items-center gap-1">
                                    <span>📦 ID:</span>
                                    <span className="font-mono text-indigo-650">{selectedHistoryOrder.id}</span>
                                  </h3>
                                  <button 
                                    type="button" 
                                    onClick={() => setSelectedHistoryOrder(null)}
                                    className="h-7 w-7 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-full flex items-center justify-center cursor-pointer transition-all"
                                  >
                                    <X className="h-4 w-4" />
                                  </button>
                                </div>
                                
                                <div className="space-y-3.5 text-xs text-slate-700">
                                  <div className="grid grid-cols-2 gap-2">
                                    <div>
                                      <span className="text-slate-400 block text-[9px] uppercase font-bold tracking-wider">{translations[appLang].orderDate}</span>
                                      <span className="font-extrabold text-slate-800">{selectedHistoryOrder.date || "25-05-2026"}</span>
                                    </div>
                                    <div>
                                      <span className="text-slate-400 block text-[9px] uppercase font-bold tracking-wider">{translations[appLang].paymentMethodLabel}</span>
                                      <span className="font-extrabold text-slate-800 uppercase px-2 py-0.5 bg-slate-100 rounded-md inline-block mt-0.5">
                                        {selectedHistoryOrder.paymentMethod === "wallet" ? (appLang === "bn" ? "ওয়ালেট" : "Wallet") : (appLang === "bn" ? "ক্যাশ" : "Cash")}
                                      </span>
                                    </div>
                                  </div>

                                  {orderLabels[selectedHistoryOrder.id] && (() => {
                                    const modalLabel = orderLabels[selectedHistoryOrder.id];
                                    const colorMap: Record<string, string> = {
                                      indigo: "bg-indigo-50 text-indigo-750 border-indigo-150",
                                      emerald: "bg-emerald-50 text-emerald-750 border-emerald-150",
                                      rose: "bg-rose-50 text-rose-750 border-rose-150",
                                      amber: "bg-amber-50 text-amber-750 border-amber-150",
                                      purple: "bg-purple-50 text-purple-750 border-purple-150",
                                      blue: "bg-blue-50 text-blue-750 border-blue-150",
                                    };
                                    return (
                                      <div className={`p-2.5 rounded-xl border flex items-center justify-between text-[10px] font-extrabold ${colorMap[modalLabel.color] || colorMap.indigo} animate-fade-in`}>
                                        <div className="flex items-center gap-1.5 font-sans">
                                          <Bookmark className="h-3.5 w-3.5" />
                                          <span>{appLang === "bn" ? "অর্গানাইজড লেবেল:" : "Organized Label:"}</span>
                                        </div>
                                        <span className="uppercase text-[10.5px] tracking-wide font-sans">{modalLabel.text}</span>
                                      </div>
                                    );
                                  })()}

                                  <div className="border border-slate-200 rounded-2xl p-3 bg-slate-50/50 space-y-2">
                                    <h4 className="font-black text-slate-700 border-b border-dashed border-slate-200 pb-1.5 flex justify-between items-center text-[9.5px] uppercase tracking-wider">
                                      <span>{translations[appLang].itemsScrambler}</span>
                                      <span className="bg-slate-200 text-slate-700 px-1.5 py-0.2 rounded-full font-sans font-extrabold text-[9.5px]">{selectedHistoryOrder.items.length} ITM</span>
                                    </h4>
                                    <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                                      {selectedHistoryOrder.items.map((it, idx) => (
                                        <div key={idx} className="flex justify-between text-[11px] text-slate-600 font-medium leading-tight">
                                          <span>{it.product.name} × {it.quantity}</span>
                                          <span className="font-black text-slate-900 shrink-0 ml-1">৳{it.product.price * it.quantity}</span>
                                        </div>
                                      ))}
                                    </div>
                                    <div className="border-t border-slate-200 pt-2 flex justify-between items-center text-xs font-black">
                                      <span className="text-slate-500">{translations[appLang].totalCost}</span>
                                      <span className="text-indigo-600 text-sm font-sans font-extrabold">৳{selectedHistoryOrder.totalAmount} BDT</span>
                                    </div>
                                  </div>

                                  {selectedHistoryOrder.rating && (
                                    <div className="p-2.5 rounded-xl bg-amber-50/50 border border-amber-200 text-[10.5px]">
                                      <div className="flex items-center gap-1 font-bold text-amber-900 mb-1">
                                        <span>🌟 আপনার রেটিং:</span>
                                        <div className="flex">
                                          {Array.from({ length: 5 }).map((_, starIdx) => (
                                            <Star 
                                              key={starIdx} 
                                              className={`h-3 w-3 ${starIdx < (selectedHistoryOrder.rating ?? 0) ? "text-amber-500 fill-amber-300" : "text-slate-200"}`} 
                                            />
                                          ))}
                                        </div>
                                      </div>
                                      {selectedHistoryOrder.feedback && (
                                        <p className="text-slate-500 italic leading-relaxed">"{selectedHistoryOrder.feedback}"</p>
                                      )}
                                    </div>
                                  )}
                                </div>

                                <button
                                  type="button"
                                  onClick={() => setSelectedHistoryOrder(null)}
                                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black text-xs py-2.5 rounded-xl transition cursor-pointer active:scale-95 duration-200 shadow-sm"
                                >
                                  {appLang === "bn" ? "বন্ধ করুন" : "Close"}
                                </button>
                              </motion.div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )}

                    {/* SUB: LOG OUT CONFIRM MODAL OVERLAY */}
                    {subPage === "logout_confirm" && (
                      <div className="space-y-4">
                        <div className="bg-white p-5 rounded-2xl border border-rose-100 text-center space-y-4 shadow-sm relative overflow-hidden">
                          <div className="absolute top-0 left-0 w-full h-1 bg-rose-500" />
                          <div className="h-11 w-11 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center text-xl mx-auto">
                            ⚠️
                          </div>
                          <div className="space-y-1.5">
                            <h4 className="text-sm font-black text-slate-800">আপনি কি নিশ্চিতভাবেই একতা সুপার অ্যাপ সেশন থেকে বিদায় নিতে চান?</h4>
                            <p className="text-[11px] text-slate-400">লগ আউট করলে আপনার ট্র্যাকিং হিস্টোরি সুরক্ষিত কিন্তু অতিথি সেশনে রূপান্তর হবে।</p>
                          </div>

                          <div className="grid grid-cols-2 gap-2.5">
                            <button
                              type="button"
                              onClick={() => {
                                setIsLoggedIn(false);
                                triggerToast("✓ একতা আইডি থেকে সফলভাবে লগ আউট সম্পন্ন হয়েছে", "info");
                                setSubPage(null);
                              }}
                              className="py-2.5 bg-rose-600 hover:bg-rose-550 text-white font-black text-xs rounded-xl shadow-sm transition active:scale-95 cursor-pointer"
                            >
                              হ্যাঁ, লগ আউট করুন
                            </button>
                            <button
                              type="button"
                              onClick={() => setSubPage(null)}
                              className="py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-xs rounded-xl transition active:scale-95 cursor-pointer"
                            >
                              না, ফিরে যান
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* SUB: MY BOOKINGS SCREEN (PRESERVING RATINGS ENDPOINTS!) */}
                    {subPage === "bookings" && (
                      <div className="space-y-4">
                        {/* Quick Segment Statistics tab triggers */}
                        <div className="grid grid-cols-4 border border-slate-200 rounded-2xl overflow-hidden bg-white text-center">
                          {[
                            { key: "orders", label: "প্রোডাক্ট", count: orders.length, icon: <ShoppingBag className="h-4 w-4 mx-auto mb-1 text-blue-500" /> },
                            { key: "cars", label: "গাড়ি", count: carBookings.length, icon: <Car className="h-4 w-4 mx-auto mb-1 text-amber-500" /> },
                            { key: "parcels", label: "পার্সেল", count: parcelBookings.length, icon: <Truck className="h-4 w-4 mx-auto mb-1 text-indigo-500" /> },
                            { key: "services", label: "সার্ভিস", count: serviceBookings.length, icon: <Wrench className="h-4 w-4 mx-auto mb-1 text-purple-500" /> }
                          ].map((tab) => {
                            const active = activeTab === tab.key;
                            return (
                              <button
                                key={tab.key}
                                type="button"
                                id={`tab-profile-${tab.key}`}
                                onClick={() => setActiveTab(tab.key as any)}
                                className={`py-3 px-1 text-[10px] font-semibold border-b-2 transition focus:outline-none cursor-pointer ${
                                  active ? "border-indigo-600 bg-slate-50 text-indigo-700 font-bold" : "border-transparent text-slate-500 hover:text-slate-800"
                                }`}
                              >
                                {tab.icon}
                                <span>{tab.label}</span>
                                <span className="ml-1 bg-slate-100 text-slate-800 text-[9px] px-1.5 py-0.2 rounded-full font-bold">
                                  {tab.count}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Active state listings */}
                        <div className="space-y-3.5">
                          {/* ORDERS TAB */}
                          {activeTab === "orders" && (
                            <div className="space-y-3">
                              <h4 className="text-[10px] uppercase font-extrabold text-slate-400">আমার কেনাকাটা খাতা</h4>

                              {orders.length === 0 ? (
                                <div className="p-8 text-center bg-white rounded-2xl border text-slate-400 text-xs">
                                  এখনো কোনো প্রোডাক্ট বা ফুড অর্ডার করা হয়নি।
                                </div>
                              ) : (
                                orders.map((ord) => (
                                  <OrderCard key={ord.id} ord={ord} onRateOrder={onRateOrder} />
                                ))
                              )}
                            </div>
                          )}

                          {/* RENTAL CARS TAB */}
                          {activeTab === "cars" && (
                            <div className="space-y-3">
                              <h4 className="text-[10px] uppercase font-extrabold text-slate-400">গাড়ি বুকিং লিস্ট</h4>

                              {carBookings.length === 0 ? (
                                <div className="p-8 text-center bg-white rounded-2xl border text-slate-400 text-xs">
                                  এখনো কোনো রেন্টাল কার বুকিং নেই।
                                </div>
                              ) : (
                                carBookings.map((car) => (
                                  <div key={car.id} className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm space-y-2.5">
                                    <div className="flex justify-between items-center text-xs">
                                      <span className="font-bold text-slate-800">বुकিং আইডি: {car.id}</span>
                                      <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 font-bold border border-amber-100 uppercase text-[10px]">
                                        {car.status}
                                      </span>
                                    </div>

                                    <div className="text-xs leading-relaxed space-y-1 text-slate-600">
                                      <p>🚗 <strong>যানবাহন:</strong> {car.carName} ({car.hours} ঘণ্টা)</p>
                                      <p>📍 <strong>যাত্রাস্থল:</strong> {car.pickupAddress}</p>
                                      <p>🏁 <strong>গন্তব্য:</strong> {car.destinationAddress}</p>
                                      <p>⏰ <strong>তারিখ:</strong> {car.scheduleTime}</p>
                                    </div>

                                    {car.driverName && (
                                      <div className="p-2.5 rounded-lg bg-slate-50 text-xs space-y-1 border">
                                        <p className="font-bold text-slate-800 flex items-center justify-between">
                                          <span>👨‍✈️ চালক: {car.driverName}</span>
                                          <span className="text-[10px] text-indigo-600 flex items-center gap-0.5"><Phone className="h-3 w-3 inline" /> {car.driverPhone}</span>
                                        </p>
                                        <p className="text-[10px] text-slate-400">🔢 লাইসেন্স নম্বর: {car.licensePlate}</p>
                                      </div>
                                    )}

                                    <div className="text-right text-xs pt-1.5 border-t">
                                      মোট বুকিং পরিশোধিত ভাড়া: <strong className="text-slate-900 text-sm">৳{car.cost}</strong>
                                    </div>
                                  </div>
                                ))
                              )}
                            </div>
                          )}

                          {/* PARCELS TAB */}
                          {activeTab === "parcels" && (
                            <div className="space-y-3">
                              <h4 className="text-[10px] uppercase font-extrabold text-slate-400">পার্সেল ডেলিভারি খাতা</h4>

                              {parcelBookings.length === 0 ? (
                                <div className="p-8 text-center bg-white rounded-2xl border text-slate-400 text-xs">
                                  এখনো কোনো পার্সেল বুকিং নেই।
                                </div>
                              ) : (
                                parcelBookings.map((prc) => (
                                  <div key={prc.id} className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm space-y-2 text-xs">
                                    <div className="flex justify-between items-center">
                                      <span className="font-bold text-slate-800">পার্সেল আইডি: {prc.id}</span>
                                      <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-bold border border-blue-100 uppercase text-[10px]">
                                        {prc.status}
                                      </span>
                                    </div>

                                    <div className="space-y-1.5 text-slate-600">
                                      <p>📦 <strong>পণ্য ক্যাটাগরি:</strong> {prc.itemType || 'ডকুমেন্ট'} ({prc.weight} কেজি)</p>
                                      <p>📤 <strong>প্রেরক:</strong> {prc.pickupName} ({prc.pickupAddress})</p>
                                      <p>📥 <strong>প্রাপক:</strong> {prc.dropName} ({prc.dropAddress})</p>
                                    </div>

                                    <div className="text-right pt-1.5 border-t">
                                      পরিশোধিত ভাড়া: <strong className="text-slate-950 font-display">৳{prc.cost}</strong>
                                    </div>
                                  </div>
                                ))
                              )}
                            </div>
                          )}

                          {/* HOME SERVICES TAB */}
                          {activeTab === "services" && (
                            <div className="space-y-3">
                              <h4 className="text-[10px] uppercase font-extrabold text-slate-400">হোম সার্ভিসেস বুকিং অ্যাপয়েন্টমেন্ট</h4>

                              {serviceBookings.length === 0 ? (
                                <div className="p-8 text-center bg-white rounded-2xl border text-slate-400 text-xs">
                                  বাসাবাড়ির কোনো টেকনিক্যাল সার্ভিস বুকিং করা নেই।
                                </div>
                              ) : (
                                serviceBookings.map((srv) => (
                                  <div key={srv.id} className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm space-y-2.5 text-xs">
                                    <div className="flex justify-between items-center">
                                      <span className="font-bold text-slate-800">সার্ভিস বুকিং: {srv.id}</span>
                                      <span className="px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 font-bold border border-purple-100 uppercase text-[10px]">
                                        {srv.status}
                                      </span>
                                    </div>

                                    <div className="space-y-1 text-slate-600">
                                      <p>🏠 <strong>সার্ভিস প্রকার:</strong> {srv.serviceName}</p>
                                      <p>📆 <strong>নির্ধারিত স্লট:</strong> {srv.date} ({srv.timeSlot})</p>
                                      <p>📍 <strong>ঠিকানা:</strong> {srv.address}</p>
                                    </div>

                                    {srv.expertName && (
                                      <div className="p-2 bg-slate-50 border rounded-lg text-slate-700 flex items-center justify-between">
                                        <div>
                                          <p className="font-bold">👨‍🔧 টেকনিশিয়ান: {srv.expertName}</p>
                                          <p className="text-[10px] text-slate-400 mt-0.5">রেটিং: {srv.expertRating} ★  |  {srv.expertPhone}</p>
                                        </div>
                                        <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full font-bold">নিরাপদ ভেরিফায়েড</span>
                                      </div>
                                    )}

                                    <div className="text-right pt-1.5 border-t">
                                      পরিশোধিত ভিজিটিং ফি: <strong className="text-slate-950 text-sm">৳{srv.cost}</strong>
                                    </div>
                                  </div>
                                ))
                              )}
                            </div>
                          )}
                        </div>

                      </div>
                    )}

                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom floating premium feedback Toast Notifier container */}
            <AnimatePresence>
              {toast && (
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.95 }}
                  className="absolute bottom-5 left-4 right-4 z-50 p-3 bg-indigo-900 border border-indigo-950 text-white text-xs font-black rounded-xl shadow-xl flex items-center gap-2"
                >
                  <span className="text-sm select-none">📢</span>
                  <div className="flex-1">{toast.msg}</div>
                  <button type="button" onClick={() => setToast(null)} className="text-indigo-200 hover:text-white font-black text-xs px-1">✕</button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Aesthetic architectural footer details */}
            <div className="p-2 bg-slate-100 text-[10px] text-slate-400 text-center border-t select-none font-bold">
              <span>* একতা ড্রয়ার সিকিউর সেশন জোন • v1.4.2</span>
            </div>
          </motion.div>
        </React.Fragment>
      )}
    </AnimatePresence>
  );
}
