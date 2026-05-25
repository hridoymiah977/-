import React, { useState } from "react";
import { 
  Store, 
  ShoppingBag, 
  Settings, 
  Edit3, 
  Sliders, 
  Check, 
  TrendingUp, 
  Grid, 
  AlertTriangle,
  RotateCcw,
  CheckCircle,
  Eye,
  CheckSquare,
  X
} from "lucide-react";
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  Cell 
} from "recharts";
import { Product, Order, Category } from "../types";
import { translations } from "../utils/translations";

interface SellerPanelProps {
  categories: Category[];
  allProducts: Record<string, Product[]>;
  orders: Order[];
  onUpdateSellerProduct: (category: string, productId: string, price: number, stock: number) => void;
  sellerSuccess: string | null;
  appLang: "bn" | "en";
  changeLanguage: (newLang: "bn" | "en") => void;
}

export default function SellerPanel({
  categories,
  allProducts,
  orders,
  onUpdateSellerProduct,
  sellerSuccess,
  appLang,
  changeLanguage
}: SellerPanelProps) {
  // A few seller profiles mapped to categories
  const sellerProfiles = [
    { id: "grocery", name: "একতা সুপার গ্রোসারি মার্ট", icon: "🌽", tag: "Grocery", desc: "তাজা ফলমূল, মসুর ডাল ও তেল বিক্রেতা" },
    { id: "food", name: " পুরান ঢাকা কাচ্চি এক্সপ্রেস", icon: "🍗", tag: "Food", desc: "সুস্বাদু ঐতিহ্যবাহী বিরিয়ানি ও ফাস্টফুড প্ল্যাটার" },
    { id: "fashion", name: "রয়্যাল এম্ব্রয়ডারি ফ্যাশন", icon: "👔", tag: "Fashion", desc: "মানসম্পন্ন কটন পাঞ্জাবি ও শাড়ি কালেকশন" },
    { id: "medicine", name: "ইউনাইটেড ফার্মেসি ও ড্রাগস", icon: "🏥", tag: "Medicine", desc: "জরুরি লাইফ সেভিং ওষুধ ও প্যারাসিটামল" }
  ];

  const [activeProfileId, setActiveProfileId] = useState<string>("grocery");
  
  // Selection of product to edit
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState<string>("");
  const [editStock, setEditStock] = useState<string>("");

  // Bulk Selection and Updates State
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>([]);
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);
  const [bulkPriceEnabled, setBulkPriceEnabled] = useState(false);
  const [bulkPriceChangeType, setBulkPriceChangeType] = useState<"fixed" | "add" | "sub">("fixed");
  const [bulkPriceValue, setBulkPriceValue] = useState("");
  const [bulkStockEnabled, setBulkStockEnabled] = useState(false);
  const [bulkStockChangeType, setBulkStockChangeType] = useState<"fixed" | "add" | "sub">("fixed");
  const [bulkStockValue, setBulkStockValue] = useState("");

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedProductIds(currentSellerProducts.map(p => p.id));
    } else {
      setSelectedProductIds([]);
    }
  };

  const handleSelectProduct = (productId: string, checked: boolean) => {
    if (checked) {
      setSelectedProductIds(prev => [...prev, productId]);
    } else {
      setSelectedProductIds(prev => prev.filter(id => id !== productId));
    }
  };

  const handleApplyBulkUpdate = () => {
    if (!bulkPriceEnabled && !bulkStockEnabled) {
      alert(appLang === "bn" ? "অনুগ্রহ করে অন্তত একটি আপডেট ফিল্ড (মূল্য বা স্টক) নির্বাচন করুন।" : "Please select at least one field to update (Price or Stock).");
      return;
    }

    selectedProductIds.forEach(id => {
      const product = currentSellerProducts.find(p => p.id === id);
      if (!product) return;

      let finalPrice = product.price;
      if (bulkPriceEnabled) {
        const val = Number(bulkPriceValue);
        if (!isNaN(val)) {
          if (bulkPriceChangeType === "fixed") {
            finalPrice = val;
          } else if (bulkPriceChangeType === "add") {
            finalPrice = product.price + val;
          } else if (bulkPriceChangeType === "sub") {
            finalPrice = Math.max(0, product.price - val);
          }
        }
      }

      let finalStock = product.stock ?? 50;
      if (bulkStockEnabled) {
        const val = Number(bulkStockValue);
        if (!isNaN(val)) {
          if (bulkStockChangeType === "fixed") {
            finalStock = val;
          } else if (bulkStockChangeType === "add") {
            finalStock = (product.stock ?? 50) + val;
          } else if (bulkStockChangeType === "sub") {
            finalStock = Math.max(0, (product.stock ?? 50) - val);
          }
        }
      }

      // Safeguard price & stock
      finalPrice = Math.max(0, Math.round(finalPrice * 100) / 100);
      finalStock = Math.max(0, Math.round(finalStock));

      // Invoke categories callback
      onUpdateSellerProduct(activeProfileId, id, finalPrice, finalStock);
    });

    // Reset selection and close modal
    setSelectedProductIds([]);
    setIsBulkModalOpen(false);
    
    // Clear Form
    setBulkPriceEnabled(false);
    setBulkPriceValue("");
    setBulkStockEnabled(false);
    setBulkStockValue("");
  };

  const currentProfile = sellerProfiles.find(p => p.id === activeProfileId) || sellerProfiles[0];
  const currentSellerProducts = allProducts[activeProfileId] || [];

  // Filter orders that contain items from this seller's tag
  const filteredOrders = orders.filter(o => 
    o.items.some(item => item.product.tag?.toLowerCase() === currentProfile.tag.toLowerCase())
  );

  // Stats calculation
  const totalSellerRevenue = filteredOrders.reduce((sum, o) => {
    // calculate portion of order revenue for this specific seller
    const sellerItemsTotal = o.items
      .filter(it => it.product.tag?.toLowerCase() === currentProfile.tag.toLowerCase())
      .reduce((s, it) => s + (it.product.price * it.quantity), 0);
    return sum + sellerItemsTotal;
  }, 0);

  const lowStockProducts = currentSellerProducts.filter(p => (p.stock !== undefined && p.stock < 5));

  // Chart Metric Selection State
  const [chartMetric, setChartMetric] = useState<"units" | "revenue">("units");
  const [chartShowZeroSales, setChartShowZeroSales] = useState<boolean>(true);

  // Compute product performance data for Recharts
  let performanceData = currentSellerProducts.map(p => {
    // Count units sold
    const unitsSold = orders.reduce((total, order) => {
      const matchingItems = order.items.filter(item => item.product.id === p.id);
      const sumQty = matchingItems.reduce((sum, item) => sum + item.quantity, 0);
      return total + sumQty;
    }, 0);

    const revenue = unitsSold * p.price;

    return {
      id: p.id,
      name: p.name,
      displayName: p.name.length > 14 ? p.name.substring(0, 12) + "..." : p.name,
      unitsSold: unitsSold,
      revenue: revenue,
      price: p.price
    };
  });

  // Filter out zero sales if toggle is off
  if (!chartShowZeroSales) {
    performanceData = performanceData.filter(item => item.unitsSold > 0);
  }

  // Sort descending by selected metric
  performanceData.sort((a, b) => {
    if (chartMetric === "units") {
      return b.unitsSold - a.unitsSold;
    } else {
      return b.revenue - a.revenue;
    }
  });

  const hasAnySales = performanceData.some(p => p.unitsSold > 0);

  const startEditing = (p: Product) => {
    setEditingProductId(p.id);
    setEditPrice(p.price.toString());
    setEditStock((p.stock ?? 50).toString());
  };

  const saveProductChanges = (productId: string) => {
    const priceNum = Number(editPrice);
    const stockNum = Number(editStock);
    if (isNaN(priceNum) || isNaN(stockNum)) {
      alert("অনুগ্রহ করে সঠিক মূল্য এবং স্টকের সংখ্যা প্রদান করুন।");
      return;
    }
    onUpdateSellerProduct(activeProfileId, productId, priceNum, stockNum);
    setEditingProductId(null);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6 space-y-6 animate-fade-in">
      
      {/* Seller Hub Header */}
      <div className="bg-slate-50 border border-slate-200/80 rounded-3xl p-6 shadow-sm flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6">
        <div className="flex items-center gap-3.5 flex-1">
          <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600 shrink-0 text-2xl">
            <Store className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
              {translations[appLang].sellerPanelTitle}
            </h1>
            <p className="text-slate-500 text-xs md:text-sm">
              {translations[appLang].sellerDesc}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 w-full xl:w-auto">
          {/* Seller Section Language Toggle */}
          <div className="flex items-center gap-1 bg-white border border-slate-200 p-1 rounded-xl shadow-sm">
            <button
              type="button"
              id="seller-lang-bn"
              onClick={() => changeLanguage("bn")}
              className={`text-[10px] font-black px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                appLang === "bn" ? "bg-indigo-600 text-white font-extrabold shadow" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              বাংলা (BN)
            </button>
            <button
              type="button"
              id="seller-lang-en"
              onClick={() => changeLanguage("en")}
              className={`text-[10px] font-black px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                appLang === "en" ? "bg-indigo-600 text-white font-extrabold shadow" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              English (EN)
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {sellerProfiles.map(profile => (
              <button
                key={profile.id}
                onClick={() => {
                  setActiveProfileId(profile.id);
                  setEditingProductId(null);
                  setSelectedProductIds([]);
                }}
                className={`px-3 py-2 rounded-xl text-xs font-bold cursor-pointer border flex items-center gap-1.5 transition active:scale-95 duration-200 ${
                  activeProfileId === profile.id
                    ? "bg-indigo-600 text-white border-indigo-700 shadow-md shadow-indigo-100 scale-105"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                }`}
              >
                <span>{profile.icon}</span>
                <span>{profile.name.split(" ")[0]} {appLang === "bn" ? "সেলার" : "Seller"}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Selected Seller Profile Info Card */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 space-y-1 bg-gradient-to-r from-indigo-50/20 to-sky-50/25">
        <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
          <span className="text-xl">{currentProfile.icon}</span>
          <span>সেলার: {currentProfile.name}</span>
        </h2>
        <p className="text-xs text-slate-500 font-medium">{currentProfile.desc} • ক্যাটাগরি ট্যাগ: <span className="text-indigo-600 font-bold font-mono text-[10px] bg-indigo-50 p-1 rounded uppercase">{currentProfile.tag}</span></p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Stat 1 */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-xs flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold block uppercase">
              {appLang === "bn" ? "দোকানের আজকের মোট বিক্রি" : "Today's Outlet Sales"}
            </span>
            <span className="text-lg font-extrabold text-slate-800">৳{totalSellerRevenue}</span>
          </div>
        </div>

        {/* Stat 2 */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-xs flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600">
            <Grid className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold block uppercase">
              {appLang === "bn" ? "সক্রিয় প্রোডাক্ট সংখ্যা" : "Active Catalog Products"}
            </span>
            <span className="text-lg font-extrabold text-slate-800">
              {currentSellerProducts.length} {appLang === "bn" ? "টি" : "items"}
            </span>
          </div>
        </div>

        {/* Stat 3 */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-xs flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-rose-50 text-rose-600">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold block uppercase">
              {appLang === "bn" ? "স্টক অত্যন্ত কম (Below 5)" : "Critical Low Stock (< 5)"}
            </span>
            <span className="text-lg font-extrabold text-slate-800">
              {lowStockProducts.length} {appLang === "bn" ? "টি" : "items"}
            </span>
          </div>
        </div>
      </div>

      {/* Notification banner */}
      {sellerSuccess && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl px-5 py-3 text-xs md:text-sm flex items-center gap-2.5 shadow-sm">
          <CheckCircle className="h-5 w-5 text-emerald-600" />
          <span className="font-bold">{sellerSuccess}</span>
        </div>
      )}

      {/* Product Performance Chart Card */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 space-y-4 shadow-sm" id="product-performance-chart">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-50 text-indigo-650">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-black text-slate-850">
                {appLang === "bn" ? `${currentProfile.name} • বিক্রয় কর্মক্ষমতা রেন্ডার` : `${currentProfile.name} • Product Performance Analysis`}
              </h3>
              <p className="text-[10.5px] text-slate-400 font-bold mt-0.5">
                {appLang === "bn" 
                  ? "Recharts ব্যবহার করে ক্যাটাগরি অনুসারে পণ্যের বিক্রয় বিশ্লেষণ" 
                  : "Category level sales metrics and revenue breakdown rendered live using Recharts"
                }
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Metric Mode Toggle */}
            <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setChartMetric("units")}
                className={`text-[10px] font-extrabold px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  chartMetric === "units" ? "bg-indigo-600 text-white shadow-xs" : "text-slate-550 hover:text-slate-800"
                }`}
              >
                {appLang === "bn" ? "বিক্রয়ের সংখ্যা" : "Units Sold"}
              </button>
              <button
                type="button"
                onClick={() => setChartMetric("revenue")}
                className={`text-[10px] font-extrabold px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  chartMetric === "revenue" ? "bg-emerald-600 text-white shadow-xs" : "text-slate-550 hover:text-slate-800"
                }`}
              >
                {appLang === "bn" ? "মোট আয় (৳)" : "Revenue (৳)"}
              </button>
            </div>

            {/* Include Zero Sales Toggle */}
            <label className="flex items-center gap-1.5 bg-slate-55/40 border border-slate-200 px-3 py-1.8 rounded-xl text-[10.5px] font-extrabold text-slate-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={chartShowZeroSales}
                onChange={(e) => setChartShowZeroSales(e.target.checked)}
                className="w-3.5 h-3.5 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer"
              />
              <span>{appLang === "bn" ? "০-বিক্রি সহ দেখুন" : "Include 0-Sales"}</span>
            </label>
          </div>
        </div>

        {performanceData.length === 0 ? (
          <div className="py-12 text-center text-slate-400 italic text-xs">
            {appLang === "bn" ? "এই ফিল্টারে দেখানোর মতো কোনো ক্রোম পণ্য উপলব্ধ নেই।" : "No items available to display with the current chart filters."}
          </div>
        ) : !hasAnySales && !chartShowZeroSales ? (
          <div className="py-12 text-center text-slate-400 italic text-xs space-y-1.5">
            <p>{appLang === "bn" ? "কোন বিক্রয় রেকর্ড নেই!" : "No sales recorded yet!"}</p>
            <p className="text-[10px] text-slate-400 font-normal">
              {appLang === "bn" 
                ? "পূ্র্বে বিক্রি হওয়া পণ্য দেখতে '০-বিক্রি সহ দেখুন' স্লাইডার চালু করুন" 
                : "Enable 'Include 0-Sales' or place purchase orders from the customer dashboard to see data."
              }
            </p>
          </div>
        ) : (
          <div className="w-full">
            <div className="h-[250px] w-full mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="displayName" 
                    tick={{ fill: '#64748b', fontSize: 10, fontWeight: 700 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis 
                    tick={{ fill: '#64748b', fontSize: 10, fontWeight: 700 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip 
                    cursor={{ fill: 'rgba(238, 242, 255, 0.4)' }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-slate-900 text-white p-3 rounded-2xl border border-slate-805 text-xs shadow-2xl min-w-[180px] font-sans">
                            <p className="font-extrabold text-indigo-300 mb-1.5 border-b border-slate-800 pb-1">{data.name}</p>
                            <p className="font-bold flex justify-between gap-4 py-0.5">
                              <span>{appLang === "bn" ? "অর্ডার সংখ্যা:" : "Units Sold:"}</span>
                              <span className="font-mono text-emerald-400">{data.unitsSold} {appLang === "bn" ? "টি" : "units"}</span>
                            </p>
                            <p className="font-bold flex justify-between gap-4 py-0.5">
                              <span>{appLang === "bn" ? "মোট আয়:" : "Revenue:"}</span>
                              <span className="font-mono text-amber-400">৳{data.revenue}</span>
                            </p>
                            <p className="font-semibold text-[10px] text-slate-400 flex justify-between mt-1 pt-1 border-t border-slate-800/60">
                              <span>{appLang === "bn" ? "একক দাম:" : "Unit Price:"}</span>
                              <span>৳{data.price}</span>
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar 
                    dataKey={chartMetric === "units" ? "unitsSold" : "revenue"} 
                    radius={[6, 6, 0, 0]}
                    maxBarSize={45}
                  >
                    {performanceData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={
                          chartMetric === "units" 
                            ? (entry.unitsSold > 0 ? "#6366f1" : "#cbd5e1") 
                            : (entry.revenue > 0 ? "#10b981" : "#cbd5e1")
                        } 
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            
            <p className="text-[10px] text-slate-400 font-bold flex items-center gap-1 mt-2 bg-slate-50 p-2 rounded-xl border border-slate-100 italic">
              💡 {appLang === "bn" 
                ? "পরামর্শ: গ্রাহকদের প্যানেল থেকে কোনো পণ্য অর্ডার করা হলে, Recharts চার্টটি সরাসরি ও রিয়েল-টাইমে আপডেট হবে।" 
                : "Tip: Placing standard checkouts in the Customer dashboard will render live updates on this diagram automatically."
              }
            </p>
          </div>
        )}
      </div>

      {/* Main split dashboard content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Column 1: Inventory price & stock modifier */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-3 border-b border-slate-100 gap-3">
            <div className="flex items-center gap-1.5">
              <input
                type="checkbox"
                id="select-all-products"
                checked={currentSellerProducts.length > 0 && selectedProductIds.length === currentSellerProducts.length}
                onChange={(e) => handleSelectAll(e.target.checked)}
                className="w-4 h-4 text-indigo-600 border-slate-350 rounded focus:ring-indigo-505 cursor-pointer"
              />
              <label htmlFor="select-all-products" className="text-xs md:text-sm font-black text-slate-800 cursor-pointer flex items-center gap-1.5 select-none">
                <span>{appLang === "bn" ? "সব নির্বাচন করুন" : "Select All Products"}</span>
                <span className="bg-slate-100/80 text-slate-600 px-1.5 py-0.5 rounded text-[10px] font-sans font-extrabold">({selectedProductIds.length}/{currentSellerProducts.length})</span>
              </label>
            </div>
            
            <div className="flex items-center gap-2 w-full sm:w-auto">
              {selectedProductIds.length > 0 && (
                <button
                  type="button"
                  id="btn-bulk-update-modal"
                  onClick={() => setIsBulkModalOpen(true)}
                  className="bg-indigo-600 text-white font-extrabold text-[10.5px] px-3.5 py-1.8 rounded-xl shadow-md shadow-indigo-150 hover:bg-indigo-700 transition duration-200 cursor-pointer flex items-center gap-1.5 active:scale-95 animate-fade-in"
                >
                  <Sliders className="h-3.5 w-3.5 animate-pulse" />
                  <span>{appLang === "bn" ? `বাল্ক আপডেট (${selectedProductIds.length}টি)` : `Bulk Update (${selectedProductIds.length} items)`}</span>
                </button>
              )}
              <span className="text-[9.5px] text-indigo-600 font-bold bg-indigo-50/60 px-2 py-1 rounded-xl block ml-auto sm:ml-0">
                {appLang === "bn" ? "সেলার ইনভেন্টরি এডিটর" : "Seller Inventory Editor"}
              </span>
            </div>
          </div>

          <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
            {currentSellerProducts.length === 0 ? (
              <p className="text-xs text-slate-400 py-8 text-center italic">এই ক্যাটালগে কোনো প্রোডাক্ট সাবমিট নেই।</p>
            ) : null}

            {currentSellerProducts.map((p) => {
              const isEditing = editingProductId === p.id;
              const isLowStock = p.stock !== undefined && p.stock < 10;
              const isCriticalLowStock = p.stock !== undefined && p.stock < 5;
              const isSelected = selectedProductIds.includes(p.id);
              return (
                <div key={p.id} className={`p-3.5 rounded-xl transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-sans border ${
                  isSelected
                    ? "bg-indigo-50/40 border-indigo-200/80 shadow-xs"
                    : isCriticalLowStock 
                    ? "bg-rose-50/40 border-rose-200/80 shadow-xs" 
                    : "bg-slate-50 border-slate-100/75 hover:border-slate-200"
                }`}>
                  
                  {/* Left Column product Info */}
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={(e) => handleSelectProduct(p.id, e.target.checked)}
                      className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer mr-0.5"
                    />
                    <img src={p.img} alt={p.name} className="w-11 h-11 rounded-lg object-cover bg-slate-100" />
                    <div>
                      <p className="font-bold text-slate-900 leading-tight">{p.name}</p>
                      <div className="flex items-center gap-2 flex-wrap mt-1">
                        <span className="text-[10px] font-bold text-indigo-600">৳{p.price} / {p.unit}</span>
                        <span className={`px-2 py-0.5 rounded text-[8.5px] font-extrabold ${
                          isCriticalLowStock
                            ? "bg-rose-100 text-rose-700 border border-rose-200"
                            : isLowStock 
                            ? "bg-orange-50 text-orange-600 border border-orange-100" 
                            : "bg-emerald-50 text-emerald-700 border border-emerald-100"
                        }`}>
                          {appLang === "bn" ? `মজুদ: ${p.stock ?? 50}টি` : `Stock: ${p.stock ?? 50}`}
                        </span>

                        {isCriticalLowStock && (
                          <span className="bg-red-650 text-white px-2 py-0.5 rounded-lg text-[8.5px] font-black animate-pulse flex items-center gap-1 shadow-xs border border-red-700">
                            <span className="h-1.5 w-1.5 rounded-full bg-white animate-ping"></span>
                            <span>{appLang === "bn" ? "🚨 রি-স্টক করুন (৫ এর নিচে!)" : "🚨 Low Stock (Below 5!)"}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Column Action or Edit Block */}
                  {isEditing ? (
                    <div className="bg-white border p-3 rounded-xl space-y-2.5 sm:w-56 text-xs shadow-sm">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[8.5px] font-bold text-slate-400 block mb-0.5">নতুন মূল্য (৳)</label>
                          <input
                            type="number"
                            value={editPrice}
                            onChange={(e) => setEditPrice(e.target.value)}
                            className="bg-slate-50 border border-slate-200 rounded p-1 w-full text-[11px]"
                          />
                        </div>
                        <div>
                          <label className="text-[8.5px] font-bold text-slate-400 block mb-0.5">নতুন স্টক</label>
                          <input
                            type="number"
                            value={editStock}
                            onChange={(e) => setEditStock(e.target.value)}
                            className="bg-slate-50 border border-slate-200 rounded p-1 w-full text-[11px]"
                          />
                        </div>
                      </div>
                      <div className="flex gap-1.5 justify-end">
                        <button
                          onClick={() => setEditingProductId(null)}
                          className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[9.5px] font-bold border hover:bg-slate-200 cursor-pointer"
                        >
                          বাতিল
                        </button>
                        <button
                          onClick={() => saveProductChanges(p.id)}
                          className="px-2 py-1 bg-indigo-650 text-white rounded text-[9.5px] font-bold hover:bg-indigo-700 cursor-pointer"
                        >
                          সংরক্ষণ
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => startEditing(p)}
                      className="px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-xl hover:bg-indigo-100 flex items-center gap-1 text-[10px] font-bold self-start sm:self-center cursor-pointer transition active:scale-95"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      <span>স্টক বা মূল্য বদলান</span>
                    </button>
                  )}

                </div>
              );
            })}
          </div>
        </div>

        {/* Column 2: Order logs of this specific vendor */}
        <div className="bg-slate-900 text-white rounded-2xl border border-slate-800 p-5 space-y-4">
          <div className="pb-2 border-b border-slate-800">
            <h3 className="text-xs md:text-sm font-bold text-white flex items-center gap-2">
              <ShoppingBag className="h-4.5 w-4.5 text-indigo-400" />
              <span>আপনার দোকানের জন্য অর্ডার ({filteredOrders.length})</span>
            </h3>
            <p className="text-[9.5px] text-slate-400 mt-0.5">গ্রাহকদের অর্ডারের মধ্যে যেগুলো শুধু আপনার ক্যাটাগরির আওতায় পড়ে।</p>
          </div>

          <div className="space-y-3 max-h-[445px] overflow-y-auto pr-1">
            {filteredOrders.length === 0 ? (
              <p className="text-[11px] text-slate-400 py-10 text-center italic">আপনার এই আউটলেটে কোনো কাস্টমার অর্ডার নেই।</p>
            ) : null}

            {filteredOrders.map((o) => {
              // Only filter specific items that match this seller's category
              const specificItemsOfSeller = o.items.filter(
                it => it.product.tag?.toLowerCase() === currentProfile.tag.toLowerCase()
              );
              
              return (
                <div key={o.id} className="bg-slate-850 p-4 rounded-xl border border-slate-800 space-y-3 text-xs font-mono">
                  <div className="flex justify-between items-center text-[10px] pb-1.5 border-b border-slate-800">
                    <span className="font-bold text-indigo-400">{o.id}</span>
                    <span className="px-2 py-0.5 bg-slate-800 text-slate-300 font-bold rounded">{o.status}</span>
                  </div>

                  <div className="space-y-1 font-sans text-xs">
                    {specificItemsOfSeller.map((it, idx) => (
                      <p key={idx} className="text-slate-300 font-semibold">• {it.product.name} (x{it.quantity})</p>
                    ))}
                  </div>

                  <div className="flex justify-between items-center text-[10.5px] font-sans pt-1.5 border-t border-slate-800 text-slate-400">
                    <span>ঐতিহাসিক অর্ডার সময়</span>
                    <span className="font-bold text-white">{new Date(o.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Bulk Update Modal Overlay */}
      {isBulkModalOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-[9999] p-4 text-xs font-sans"
          id="bulk-update-modal-backdrop"
        >
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 space-y-5 relative animate-fade-in">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-black text-slate-850 flex items-center gap-1.5 text-indigo-950">
                  <Sliders className="h-4.5 w-4.5 text-indigo-600" />
                  <span>{appLang === "bn" ? "বাল্ক স্টক ও মূল্য আপডেট" : "Bulk Stock & Price Update"}</span>
                </h3>
                <p className="text-[10px] text-slate-400 font-bold mt-0.5 animate-pulse">
                  {appLang === "bn" 
                    ? `সরাসরি নির্বাচিত ${selectedProductIds.length}টি পণ্যের তথ্য পরিবর্তন করুন` 
                    : `Simultaneously update price/stock for ${selectedProductIds.length} selected items`
                  }
                </p>
              </div>
              <button 
                type="button" 
                onClick={() => {
                  setIsBulkModalOpen(false);
                  setBulkPriceEnabled(false);
                  setBulkStockEnabled(false);
                }}
                className="h-8 w-8 bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 rounded-full flex items-center justify-center cursor-pointer transition-all"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* List of affected products */}
            <div className="bg-slate-50 rounded-2xl p-3 border border-slate-150 space-y-2">
              <span className="text-[9.5px] uppercase tracking-wider text-slate-400 font-black block">
                {appLang === "bn" ? "নির্বাচিত পণ্যসমূহ:" : "Selected Products:"}
              </span>
              <div className="max-h-24 overflow-y-auto pr-1 space-y-1 text-[11px] font-bold text-slate-700">
                {currentSellerProducts
                  .filter(p => selectedProductIds.includes(p.id))
                  .map((p, index) => (
                    <div key={p.id} className="flex justify-between items-center bg-white border border-slate-100 px-2.5 py-1.5 rounded-xl text-[10.5px]">
                      <span className="truncate max-w-[200px]">{index + 1}. {p.name}</span>
                      <span className="font-mono text-slate-450 shrink-0 text-[9px] bg-slate-50 px-1.5 py-0.5 rounded">
                        ৳{p.price} • {p.stock ?? 50}টি
                      </span>
                    </div>
                  ))
                }
              </div>
            </div>

            <div className="space-y-4">
              {/* Option 1: Price Bulk Update */}
              <div className="border border-slate-200/80 rounded-2xl p-4 space-y-3.5 bg-white shadow-xs">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <input 
                      type="checkbox" 
                      id="bulk-price-enable" 
                      checked={bulkPriceEnabled}
                      onChange={(e) => setBulkPriceEnabled(e.target.checked)}
                      className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer"
                    />
                    <label htmlFor="bulk-price-enable" className="font-extrabold text-slate-800 cursor-pointer select-none">
                      {appLang === "bn" ? "পণ্যের মূল্য (Price) পরিবর্তন করুন" : "Update Prices"}
                    </label>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[8.5px] font-extrabold uppercase ${bulkPriceEnabled ? "bg-indigo-150 text-indigo-700 font-sans" : "bg-slate-100 text-slate-400 font-sans"}`}>
                    {bulkPriceEnabled ? (appLang === "bn" ? "সক্রিয়" : "Active") : (appLang === "bn" ? "নিষ্ক্রিয়" : "Disabled")}
                  </span>
                </div>

                {bulkPriceEnabled && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1 animate-fade-in text-xs">
                    <div>
                      <label className="text-[10px] text-slate-400 font-bold block mb-1">{appLang === "bn" ? "পরিবর্তনের নিয়ম" : "Update Action"}</label>
                      <select 
                        value={bulkPriceChangeType}
                        onChange={(e: any) => setBulkPriceChangeType(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-250 p-2 rounded-xl text-xs font-bold outline-none cursor-pointer focus:bg-white focus:ring-2 focus:ring-indigo-500"
                      >
                        <option value="fixed">{appLang === "bn" ? "নির্দিষ্ট মূল্য নির্ধারণ (Fixed)" : "Set to New Specific Price"}</option>
                        <option value="add">{appLang === "bn" ? "৳ মূল্য বাড়ান (+ Add)" : "Increase Prices by (৳)"}</option>
                        <option value="sub">{appLang === "bn" ? "৳ মূল্য কমান (- Subtract)" : "Decrease Prices by (৳)"}</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400 font-bold block mb-1">
                        {bulkPriceChangeType === "fixed" ? (appLang === "bn" ? "টাকায় আসল মূল্য" : "Absolute Price (৳)") : (appLang === "bn" ? "বদলানোর পরিমাণ (৳)" : "Amount to adjust (৳)")}
                      </label>
                      <input 
                        type="number" 
                        min="0"
                        placeholder="e.g. 50"
                        value={bulkPriceValue}
                        onChange={(e) => setBulkPriceValue(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-250 p-2 rounded-xl text-xs font-bold outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Option 2: Stock Bulk Update */}
              <div className="border border-slate-200/80 rounded-2xl p-4 space-y-3.5 bg-white shadow-xs">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <input 
                      type="checkbox" 
                      id="bulk-stock-enable" 
                      checked={bulkStockEnabled}
                      onChange={(e) => setBulkStockEnabled(e.target.checked)}
                      className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer"
                    />
                    <label htmlFor="bulk-stock-enable" className="font-extrabold text-slate-800 cursor-pointer select-none">
                      {appLang === "bn" ? "পণ্যের স্টক (Stock) পরিবর্তন করুন" : "Update Stock Counts"}
                    </label>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[8.5px] font-extrabold uppercase ${bulkStockEnabled ? "bg-indigo-150 text-indigo-700 font-sans" : "bg-slate-100 text-slate-400 font-sans"}`}>
                    {bulkStockEnabled ? (appLang === "bn" ? "সক্রিয়" : "Active") : (appLang === "bn" ? "নিষ্ক্রিয়" : "Disabled")}
                  </span>
                </div>

                {bulkStockEnabled && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1 animate-fade-in text-xs">
                    <div>
                      <label className="text-[10px] text-slate-400 font-bold block mb-1">{appLang === "bn" ? "পরিবর্তনের নিয়ম" : "Update Action"}</label>
                      <select 
                        value={bulkStockChangeType}
                        onChange={(e: any) => setBulkStockChangeType(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-250 p-2 rounded-xl text-xs font-bold outline-none cursor-pointer focus:bg-white focus:ring-2 focus:ring-indigo-500"
                      >
                        <option value="fixed">{appLang === "bn" ? "নির্দিষ্ট স্টক সংখ্যা (Fixed)" : "Set to New Specific Stock"}</option>
                        <option value="add">{appLang === "bn" ? "+ স্টক যোগ করুন (+ Add)" : "Increase Stock count by"}</option>
                        <option value="sub">{appLang === "bn" ? "- স্টক বাদ দিন (- Subtract)" : "Decrease Stock count by"}</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400 font-bold block mb-1">
                        {bulkStockChangeType === "fixed" ? (appLang === "bn" ? "নির্দিষ্ট নতুন স্টক সংখ্যা" : "Absolute Stock Count") : (appLang === "bn" ? "যুক্ত/বিয়োগের পরিমাণ" : "Amount to adjust")}
                      </label>
                      <input 
                        type="number" 
                        min="0"
                        placeholder="e.g. 10"
                        value={bulkStockValue}
                        onChange={(e) => setBulkStockValue(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-250 p-2 rounded-xl text-xs font-bold outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Actions Buttons */}
            <div className="flex gap-3 justify-end pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  setIsBulkModalOpen(false);
                  setBulkPriceEnabled(false);
                  setBulkStockEnabled(false);
                }}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold border transition duration-200 cursor-pointer active:scale-95"
              >
                {appLang === "bn" ? "বাতিল" : "Cancel"}
              </button>
              <button
                type="button"
                onClick={handleApplyBulkUpdate}
                disabled={!bulkPriceEnabled && !bulkStockEnabled}
                className={`px-6 py-2.5 rounded-xl text-xs font-black transition duration-200 cursor-pointer flex items-center gap-1.5 active:scale-95 ${
                  (bulkPriceEnabled || bulkStockEnabled)
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-150 hover:bg-indigo-700"
                    : "bg-slate-100 text-slate-400 cursor-not-allowed border-slate-200"
                }`}
              >
                <Check className="h-4 w-4" />
                <span>{appLang === "bn" ? "প্রয়োগ করুন" : "Apply Bulk Update"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
