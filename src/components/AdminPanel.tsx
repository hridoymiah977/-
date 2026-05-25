import React, { useState } from "react";
import { 
  ShieldAlert, 
  TrendingUp, 
  Package, 
  Users, 
  Coins, 
  PlusCircle, 
  Trash2, 
  CheckCircle, 
  Truck, 
  Settings, 
  Car, 
  Briefcase, 
  RefreshCw,
  Gift,
  Clock,
  ArrowRightCircle
} from "lucide-react";
import { Product, Category, Order, CarBooking, ParcelBooking, ServiceBooking } from "../types";
import { translations } from "../utils/translations";

interface AdminPanelProps {
  categories: Category[];
  allProducts: Record<string, Product[]>;
  orders: Order[];
  carBookings: CarBooking[];
  parcelBookings: ParcelBooking[];
  serviceBookings: ServiceBooking[];
  walletBalance: number;
  onUpdateStatus: (id: string, type: string, status: string, options?: any) => void;
  onAddProduct: (category: string, productData: any) => Promise<boolean>;
  onDeleteProduct: (category: string, productId: string) => void;
  onAdjustWallet: (amount: number, reason: string) => void;
  adminSuccess: string | null;
  appLang: "bn" | "en";
  changeLanguage: (newLang: "bn" | "en") => void;
}

export default function AdminPanel({
  categories,
  allProducts,
  orders,
  carBookings,
  parcelBookings,
  serviceBookings,
  walletBalance,
  onUpdateStatus,
  onAddProduct,
  onDeleteProduct,
  onAdjustWallet,
  adminSuccess,
  appLang,
  changeLanguage
}: AdminPanelProps) {
  const [activeSubTab, setActiveSubTab] = useState<"orders" | "products" | "finance">("orders");
  const [selectedCategory, setSelectedCategory] = useState<string>("grocery");

  // New product form state
  const [newProd, setNewProd] = useState({
    name: "",
    price: "",
    unit: "কেজি",
    desc: "",
    img: "",
    stock: "50",
    tag: "PRO",
    time: ""
  });

  // Wallet adjustment state
  const [adjustAmount, setAdjustAmount] = useState("");
  const [adjustReason, setAdjustReason] = useState("");

  // Statistics calculation
  const totalOrdersCount = orders.length + carBookings.length + parcelBookings.length + serviceBookings.length;
  
  const productCount = Object.values(allProducts).reduce((acc, curr) => acc + curr.length, 0);

  const calculateTotalRevenue = () => {
    const ordersRev = orders.reduce((sum, o) => sum + o.totalAmount, 0);
    const carsRev = carBookings.reduce((sum, b) => sum + b.cost, 0);
    const parcelsRev = parcelBookings.reduce((sum, b) => sum + b.cost, 0);
    const servicesRev = serviceBookings.reduce((sum, b) => sum + b.cost, 0);
    return ordersRev + carsRev + parcelsRev + servicesRev;
  };

  const totalRevenue = calculateTotalRevenue();

  const handleCreateProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProd.name || !newProd.price) {
      alert("অনুগ্রহ করে পণ্যের নাম এবং সঠিক মূল্য প্রদান করুন।");
      return;
    }
    const success = await onAddProduct(selectedCategory, {
      name: newProd.name,
      price: Number(newProd.price),
      unit: newProd.unit,
      desc: newProd.desc || undefined,
      img: newProd.img || undefined,
      stock: Number(newProd.stock) || 50,
      tag: newProd.tag,
      time: newProd.time || undefined
    });

    if (success) {
      setNewProd({
        name: "",
        price: "",
        unit: "কেজি",
        desc: "",
        img: "",
        stock: "50",
        tag: "PRO",
        time: ""
      });
    }
  };

  const handleAdjustSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = Number(adjustAmount);
    if (isNaN(amountNum) || amountNum === 0) {
      alert("সঠিক পরিমাণ উল্লেখ করুন।");
      return;
    }
    onAdjustWallet(amountNum, adjustReason || "এডমিন এডজাস্টমেন্ট ট্রানজেকশন");
    setAdjustAmount("");
    setAdjustReason("");
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6 space-y-8 animate-fade-in">
      
      {/* Admin Panel Header Title */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-900 text-white rounded-3xl p-6 shadow-xl border border-slate-800">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-2xl border border-indigo-500/30 text-indigo-400">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">
              {translations[appLang].adminPanelTitle}
            </h1>
            <p className="text-slate-400 text-xs md:text-sm">
              {translations[appLang].adminDesc}
            </p>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          {/* Admin Section Language Setup */}
          <div className="flex items-center gap-1 bg-slate-800 border border-slate-700/60 p-1 rounded-xl">
            <button
              type="button"
              id="admin-lang-bn"
              onClick={() => changeLanguage("bn")}
              className={`text-[10px] font-black px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                appLang === "bn" ? "bg-indigo-600 text-white font-extrabold shadow" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              বাংলা (BN)
            </button>
            <button
              type="button"
              id="admin-lang-en"
              onClick={() => changeLanguage("en")}
              className={`text-[10px] font-black px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                appLang === "en" ? "bg-indigo-600 text-white font-extrabold shadow" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              English (EN)
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs bg-slate-800 border border-slate-700/60 px-4 py-2.5 rounded-2xl">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-slate-300 font-bold">{translations[appLang].systemStatus}</span>
          </div>
        </div>
      </div>

      {/* Analytics High-End KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1 */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm flex items-center gap-4 hover:shadow-md transition-all">
          <div className="p-3 rounded-xl bg-orange-50 text-orange-600">
            <TrendingUp className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">মোট প্ল্যাটফর্ম রেভিনিউ</span>
            <h3 className="text-lg font-extrabold text-slate-800">৳{totalRevenue.toLocaleString()}</h3>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm flex items-center gap-4 hover:shadow-md transition-all">
          <div className="p-3 rounded-xl bg-indigo-50 text-indigo-600">
            <Package className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">মোট প্রাপ্ত অর্ডার/বুকিং</span>
            <h3 className="text-lg font-extrabold text-slate-800">{totalOrdersCount} টি</h3>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm flex items-center gap-4 hover:shadow-md transition-all">
          <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">কাস্টমার সক্রিয় ব্যালেন্স</span>
            <h3 className="text-lg font-extrabold text-slate-800">৳{walletBalance}</h3>
          </div>
        </div>

        {/* KPI 4 */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm flex items-center gap-4 hover:shadow-md transition-all">
          <div className="p-3 rounded-xl bg-sky-50 text-sky-600">
            <Settings className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">মোট নিবন্ধিত প্রোডাক্ট</span>
            <h3 className="text-lg font-extrabold text-slate-800">{productCount} টি</h3>
          </div>
        </div>
      </div>

      {/* Success Messages Banner */}
      {adminSuccess && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl px-5 py-3 text-xs md:text-sm flex items-center gap-2.5 shadow-sm animate-bounce">
          <CheckCircle className="h-5 w-5 text-emerald-600" />
          <span className="font-bold">{adminSuccess}</span>
        </div>
      )}

      {/* Control Tabs Selector */}
      <div className="bg-slate-100 p-1.5 rounded-2xl flex items-center w-full max-w-lg">
        <button
          onClick={() => setActiveSubTab("orders")}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-extrabold transition-all duration-250 cursor-pointer ${
            activeSubTab === "orders" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <Truck className="h-4 w-4" />
          <span>অর্ডার ও ট্র্যাকিং</span>
        </button>

        <button
          onClick={() => setActiveSubTab("products")}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-extrabold transition-all duration-250 cursor-pointer ${
            activeSubTab === "products" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <PlusCircle className="h-4 w-4" />
          <span>প্রোডাক্ট ক্যাটালগ</span>
        </button>

        <button
          onClick={() => setActiveSubTab("finance")}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-extrabold transition-all duration-250 cursor-pointer ${
            activeSubTab === "finance" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <Coins className="h-4 w-4" />
          <span>ওয়ালেট ফাইন্যান্স</span>
        </button>
      </div>

      {/* SECTION content */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
        
        {/* TAB 1: ORDERS & TRACKERS */}
        {activeSubTab === "orders" && (
          <div className="space-y-8">
            <div>
              <h2 className="text-base font-bold text-slate-800 flex items-center gap-2 mb-1">
                <Truck className="h-5 w-5 text-indigo-600" />
                <span>গ্রাহক পণ্য অর্ডার সমূহ ({orders.length})</span>
              </h2>
              <p className="text-xs text-slate-500">গ্রাহকদের সাবমিট করা খাবার ও গ্রোসারি অর্ডারের ম্যানুয়াল ডেলিভারি স্ট্যাটাস নিয়ন্ত্রণ প্যানেল।</p>
              
              {orders.length === 0 ? (
                <div className="text-center py-8 text-slate-400 text-xs bg-slate-50 rounded-2xl border border-dashed border-slate-200 mt-4">
                  কোনো সচল বা নতুন কাস্টমার অর্ডার নেই।
                </div>
              ) : (
                <div className="overflow-x-auto mt-4">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100 text-slate-500">
                        <th className="py-3 px-3 font-bold">অর্ডার আইডি</th>
                        <th className="py-3 px-3 font-bold">পণ্য তালিকা</th>
                        <th className="py-3 px-3 font-bold">মূল্য ও পেমেন্ট</th>
                        <th className="py-3 px-3 font-bold">বর্তমান অবস্থা</th>
                        <th className="py-3 px-3 font-semibold text-right">ম্যানেজ অ্যাকশন</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((o) => (
                        <tr key={o.id} className="border-b border-slate-100 hover:bg-slate-50/60 transition">
                          <td className="py-4 px-3 font-bold text-slate-950 font-mono">{o.id}</td>
                          <td className="py-4 px-3">
                            <div className="max-w-[220px] truncate" title={o.items.map(i => `${i.product.name} (${i.quantity} ${i.product.unit})`).join(", ")}>
                              {o.items.map(i => `${i.product.name} (x${i.quantity})`).join(", ")}
                            </div>
                          </td>
                          <td className="py-4 px-3 font-semibold text-slate-800">
                            ৳{o.totalAmount}
                            <span className="block text-[10px] text-slate-400 font-normal">{o.paymentMethod === "wallet" ? "💳 একতা ওয়ালেট" : "💵 ক্যাশ অন ডেলিভারি"}</span>
                          </td>
                          <td className="py-4 px-3">
                            <span className={`px-2 py-1 rounded-full text-[9.5px] font-bold ${
                              o.status === "ডেলিভারি সম্পন্ন" 
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-100" 
                                : "bg-orange-50 text-orange-700 border border-orange-100"
                            }`}>
                              {o.status}
                            </span>
                            {o.eta && <span className="block text-[9px] text-indigo-600 font-bold font-mono mt-1">⏱️ {o.eta}</span>}
                          </td>
                          <td className="py-4 px-3 text-right">
                            <div className="flex items-center justify-end gap-1.5 flex-wrap">
                              <button
                                onClick={() => onUpdateStatus(o.id, "order", "ডেলিভারি রাইডার রওনা দিয়েছেন", { eta: "১০ মিনিট বাকি" })}
                                className="px-2 py-1 bg-slate-900 text-white rounded hover:bg-slate-800 text-[10px] font-bold transition cursor-pointer"
                              >
                                🏍️ রওনা
                              </button>
                              <button
                                onClick={() => onUpdateStatus(o.id, "order", "ডেলিভারি সম্পন্ন")}
                                className="px-2 py-1 bg-emerald-600 text-white rounded hover:bg-emerald-550 text-[10px] font-bold transition cursor-pointer"
                              >
                                ✅ ডেলিভার
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Sub-block 2: Cab & Rent bookings */}
            <div className="pt-6 border-t border-slate-100 grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Car Bookings */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                <h3 className="text-xs md:text-sm font-bold text-slate-800 flex items-center gap-2 mb-1">
                  <Car className="h-4 w-4 text-amber-500" />
                  <span>রেন্টাল কার বুকিং ({carBookings.length})</span>
                </h3>
                {carBookings.length === 0 ? (
                  <p className="text-[11px] text-slate-400 italic py-4">কোনো কার বুকিং হিস্ট্রি নেই।</p>
                ) : (
                  <div className="space-y-3.5 mt-3 max-h-[250px] overflow-y-auto pr-1">
                    {carBookings.map((cb) => (
                      <div key={cb.id} className="bg-white p-3.5 rounded-xl border border-slate-100 space-y-2 text-xs">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-slate-900 font-mono">{cb.id}</span>
                          <span className="text-[10px] px-2 py-0.5 bg-amber-50 text-amber-800 font-bold border border-amber-200/55 rounded-full">{cb.status}</span>
                        </div>
                        <p className="text-slate-600 font-semibold">{cb.carName} • {cb.hours} ঘণ্টা</p>
                        <p className="text-[10px] text-slate-400">পিকআপ: {cb.pickupAddress} ➔ গন্তব্য: {cb.destinationAddress}</p>
                        <div className="flex gap-1.5 pt-1.5 border-t border-slate-50">
                          <button
                            onClick={() => onUpdateStatus(cb.id, "car", "ড্রাইভার ট্রাভেল করছেন", { driverName: "আরিফুল ইসলাম", driverPhone: "০১৭১২-১১২২৩৩" })}
                            className="bg-slate-950 text-white font-bold py-1 px-2 text-[9.5px] rounded hover:bg-slate-850 cursor-pointer"
                          >
                            🚕 ড্রাইভার পাঠান
                          </button>
                          <button
                            onClick={() => onUpdateStatus(cb.id, "car", "ভ্রমণ সম্পন্ন")}
                            className="bg-emerald-600 text-white font-bold py-1 px-2 text-[9.5px] rounded hover:bg-emerald-550 cursor-pointer"
                          >
                            ✅ সম্পন্ন করুন
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Parcel Bookings */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                <h3 className="text-xs md:text-sm font-bold text-slate-800 flex items-center gap-2 mb-1">
                  <Package className="h-4 w-4 text-orange-500" />
                  <span>পার্সেল এক্সপ্রেস ডেলিভারি ({parcelBookings.length})</span>
                </h3>
                {parcelBookings.length === 0 ? (
                  <p className="text-[11px] text-slate-400 italic py-4">কোনো কুরিয়ার কাস্টমার অর্ডার নেই।</p>
                ) : (
                  <div className="space-y-3.5 mt-3 max-h-[250px] overflow-y-auto pr-1">
                    {parcelBookings.map((pb) => (
                      <div key={pb.id} className="bg-white p-3.5 rounded-xl border border-slate-100 space-y-2 text-xs">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-slate-900 font-mono">{pb.id}</span>
                          <span className="text-[10px] px-2 py-0.5 bg-orange-50 text-orange-850 font-bold border border-orange-200/55 rounded-full">{pb.status}</span>
                        </div>
                        <p className="text-slate-600 font-bold">টাইপ: {pb.itemType} ({pb.weight} কেজি)</p>
                        <p className="text-[10px] text-slate-400">উৎস: {pb.pickupAddress} ➔ প্রাপক: {pb.dropAddress}</p>
                        <div className="flex gap-1.5 pt-1.5 border-t border-slate-50">
                          <button
                            onClick={() => onUpdateStatus(pb.id, "parcel", "তাত্ক্ষণিক রাইডার পথে আছে")}
                            className="bg-slate-950 text-white font-bold py-1 px-2 text-[9.5px] rounded hover:bg-slate-850 cursor-pointer"
                          >
                            🏍️ রাইডার দিন
                          </button>
                          <button
                            onClick={() => onUpdateStatus(pb.id, "parcel", "পার্সেল সফলভাবে ডেলিভারি সম্পন্ন")}
                            className="bg-emerald-600 text-white font-bold py-1 px-2 text-[9.5px] rounded hover:bg-emerald-550 cursor-pointer"
                          >
                            ✅ কুরিয়ার সম্পন্ন
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Sub-block 3: Home Services */}
            <div className="pt-6 border-t border-slate-100 bg-slate-50 p-5 rounded-2xl border border-slate-100">
              <h3 className="text-xs md:text-sm font-bold text-slate-800 flex items-center gap-2 mb-1">
                <Briefcase className="h-4 w-4 text-emerald-500" />
                <span>বাসা-বাড়ি ও টেকনিশিয়ান বুকিং সমূহ ({serviceBookings.length})</span>
              </h3>
              {serviceBookings.length === 0 ? (
                <p className="text-[11px] text-slate-400 italic py-4">কোনো সার্ভিস ভিজিট বুকিং সাবমিট করা হয়নি।</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                  {serviceBookings.map((sb) => (
                    <div key={sb.id} className="bg-white p-3.5 rounded-xl border border-slate-100 text-xs flex flex-col justify-between space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-900 font-mono">{sb.id}</span>
                        <span className="text-[10px] px-2 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-200/50 font-bold rounded-full">{sb.status}</span>
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{sb.serviceName}</p>
                        <p className="text-[10px] text-slate-500">সময়সূচী: {sb.date} ({sb.timeSlot})</p>
                        <p className="text-[10px] text-slate-400 mt-1">ঠিকানা: {sb.address}</p>
                        {sb.expertName && (
                          <div className="bg-slate-50 p-1.5 rounded text-[10px] text-slate-600 mt-2 font-semibold">
                            👷 Assigned: {sb.expertName} ({sb.expertPhone})
                          </div>
                        )}
                      </div>
                      <div className="flex gap-1.5 pt-2 border-t border-slate-50">
                        <button
                          onClick={() => onUpdateStatus(sb.id, "service", "টেকনিশিয়ান রওনা করেছেন", { expertName: "ফারদিন আহমেদ", expertPhone: "০১৭৩৩-৯৯৮৮৭৭" })}
                          className="bg-slate-950 text-white font-bold py-1 px-2 text-[9.5px] rounded hover:bg-slate-850 cursor-pointer"
                        >
                          👷 টেকনিশিয়ান এসাইন
                        </button>
                        <button
                          onClick={() => onUpdateStatus(sb.id, "service", "সার্ভিসিং সমাপ্ত")}
                          className="bg-emerald-600 text-white font-bold py-1 px-2 text-[9.5px] rounded hover:bg-emerald-550 cursor-pointer"
                        >
                          ✅ ভিজিট সম্পন্ন
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCT CATALOGUE */}
        {activeSubTab === "products" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Product Insertion Form */}
              <div className="lg:col-span-1 bg-slate-50 p-5 rounded-2xl border border-slate-200/60 max-h-[500px] overflow-y-auto">
                <h3 className="text-xs md:text-sm font-bold text-slate-800 mb-4 flex items-center gap-1.5">
                  <PlusCircle className="h-4.5 w-4.5 text-indigo-600" />
                  <span>নতুন প্রোডাক্ট/সেবা যোগ করুন</span>
                </h3>

                <form onSubmit={handleCreateProductSubmit} className="space-y-3.5 text-xs">
                  <div>
                    <label className="block text-slate-600 font-bold mb-1">ক্যাটাগরি নির্ধারণ</label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 focus:ring-1 focus:ring-indigo-500 font-semibold"
                    >
                      {categories.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-600 font-bold mb-1">প্রোডাক্ট এর নাম</label>
                    <input
                      type="text"
                      required
                      placeholder="যেমন: মিনিকেট চাল সুগন্ধি"
                      value={newProd.name}
                      onChange={(e) => setNewProd({...newProd, name: e.target.value})}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-600 font-semibold mb-1">মূল্য (৳ BDT)</label>
                      <input
                        type="number"
                        required
                        placeholder="৳ ৩২০"
                        value={newProd.price}
                        onChange={(e) => setNewProd({...newProd, price: e.target.value})}
                        className="w-full bg-white border border-slate-200 rounded-lg p-2 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-600 font-semibold mb-1">ইউনিট / পরিমাণ</label>
                      <input
                        type="text"
                        placeholder="যেমন: কেজি, প্লেট, পিস"
                        value={newProd.unit}
                        onChange={(e) => setNewProd({...newProd, unit: e.target.value})}
                        className="w-full bg-white border border-slate-200 rounded-lg p-2 focus:ring-1 focus:ring-indigo-500 font-semibold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-600 font-semibold mb-1">মজুদ লিমিট / Stock</label>
                      <input
                        type="number"
                        placeholder="যেমন: ৫০"
                        value={newProd.stock}
                        onChange={(e) => setNewProd({...newProd, stock: e.target.value})}
                        className="w-full bg-white border border-slate-200 rounded-lg p-2"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-600 font-semibold mb-1">সময় (খাবারের ক্ষেত্রে)</label>
                      <input
                        type="text"
                        placeholder="যেমন: ১৫ মিনিট (ঐচ্ছিক)"
                        value={newProd.time}
                        onChange={(e) => setNewProd({...newProd, time: e.target.value})}
                        className="w-full bg-white border border-slate-200 rounded-lg p-2"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-600 font-semibold mb-1">ছবি লিঙ্ক / URL (ঐচ্ছিক)</label>
                    <input
                      type="text"
                      placeholder="Unsplash ছবির ওয়েবলিঙ্ক দিন..."
                      value={newProd.img}
                      onChange={(e) => setNewProd({...newProd, img: e.target.value})}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 truncate"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 font-semibold mb-1">ছোট বিবরণ / ডেসক্রিপশন</label>
                    <textarea
                      placeholder="পণ্যের গুণাগুণ সম্পর্কে এক লাইনে লিখুন..."
                      value={newProd.desc}
                      onChange={(e) => setNewProd({...newProd, desc: e.target.value})}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 h-16 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-555 text-white font-extrabold py-2.5 rounded-xl cursor-pointer shadow-md transition"
                  >
                    পণ্যটি ডাটাবেজে সেভ করুন ✨
                  </button>
                </form>
              </div>

              {/* View/Delete Catalog List */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs md:text-sm font-bold text-slate-800">বিদ্যমান প্রোডাক্ট তালিকা মুছে ফেলুন</h3>
                  <div className="flex items-center gap-1">
                    {categories.map(c => (
                      <button
                        key={c.id}
                        onClick={() => setSelectedCategory(c.id)}
                        className={`px-2.5 py-1 rounded bg-slate-100 text-[10px] font-bold border cursor-pointer hover:bg-slate-200 transition ${
                          selectedCategory === c.id ? "bg-slate-900 border-slate-950 text-white hover:bg-slate-900" : "border-transparent text-slate-600"
                        }`}
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="max-h-[440px] overflow-y-auto border border-slate-100 rounded-2xl p-2 font-sans space-y-2.5">
                  {(!allProducts[selectedCategory] || allProducts[selectedCategory].length === 0) ? (
                    <div className="text-slate-400 text-center py-10 italic">এই বিভাগে কোনো আইটেম পাওয়া যায়নি।</div>
                  ) : (
                    allProducts[selectedCategory].map((p) => (
                      <div key={p.id} className="bg-white p-3 border border-slate-100 rounded-xl hover:border-slate-200 transition shadow-xs flex items-center justify-between text-xs">
                        <div className="flex items-center gap-3">
                          <img src={p.img} alt={p.name} className="w-10 h-10 rounded-lg object-cover bg-slate-50" />
                          <div>
                            <p className="font-bold text-slate-950 tracking-tight">{p.name}</p>
                            <p className="text-[10px] text-slate-400 font-semibold uppercase">{p.tag} • ৳{p.price} ({p.unit})</p>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            if (confirm(`আপনি কি "${p.name}" ক্যাটালগ থেকে স্থায়ীভাবে ডিলিট করতে চান?`)) {
                              onDeleteProduct(selectedCategory, p.id);
                            }
                          }}
                          className="bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-100/40 p-2 rounded-lg cursor-pointer transition active:scale-95 text-xs"
                          title="পণ্যটি সরিয়ে ফেলুন"
                        >
                          <Trash2 className="h-4.5 w-4.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 3: FINANCE ADJUSTMENT */}
        {activeSubTab === "finance" && (
          <div className="space-y-6 max-w-xl mx-auto">
            <div className="text-center space-y-2">
              <Coins className="h-10 w-10 text-emerald-600 mx-auto" />
              <h2 className="text-base font-bold text-slate-800">ওয়ালেট ফাইন্যান্স ও রিওয়ার্ডস বোনাস</h2>
              <p className="text-xs text-slate-500">গ্রাহকদের অ্যাকাউন্ট ব্যালেন্স পরিবর্তন করুন। আপনি বোনাস দিলে অথবা পণ্য কেনাকাটায় অফার সফলভাবে সমন্বয় করলে সরাসরি কাস্টমার ব্যালেন্স আপডেট হবে।</p>
            </div>

            <form onSubmit={handleAdjustSubmit} className="bg-slate-50 p-6 rounded-2xl border border-slate-200/50 space-y-4 text-xs">
              <div className="bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-slate-400 text-[10px] font-bold block uppercase">গ্রাহকের বর্তমান ওয়ালেট ব্যালেন্স</span>
                  <span className="text-xl font-black text-slate-900 font-sans">৳{walletBalance} BDT</span>
                </div>
                <Gift className="h-8 w-8 text-indigo-600 animate-bounce" />
              </div>

              <div>
                <label className="block text-slate-600 font-bold mb-1">ব্যালেন্স পরিবর্তনের পরিমাণ (BDT)</label>
                <input
                  type="number"
                  required
                  placeholder="যেমন: ৫০০ (পাঠাতে) অথবা -২০০ (টাকা কাটতে)"
                  value={adjustAmount}
                  onChange={(e) => setAdjustAmount(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-semibold mb-1">লেনদেনের কারণ / বিবরণ (বাংলায়)</label>
                <input
                  type="text"
                  placeholder="যেমন: একতা স্টোর স্বাগতম অফার অথবা কাস্টমার রিফান্ড"
                  value={adjustReason}
                  onChange={(e) => setAdjustReason(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-550 text-white font-extrabold py-3 rounded-xl cursor-pointer shadow-md transition text-xs"
              >
                টাকা সমন্বয় নিশ্চিত করুন 💳
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
