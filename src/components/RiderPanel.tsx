import React, { useState } from "react";
import { 
  Navigation, 
  MapPin, 
  Phone, 
  Map, 
  User, 
  DollarSign, 
  ShoppingBag, 
  CheckCircle, 
  Clock, 
  Truck,
  RotateCcw,
  Activity,
  UserCheck
} from "lucide-react";
import { Order, ParcelBooking } from "../types";
import { translations } from "../utils/translations";

interface RiderPanelProps {
  orders: Order[];
  parcelBookings: ParcelBooking[];
  onUpdateStatus: (id: string, type: string, status: string, options?: any) => void;
  userAddress: string;
  appLang: "bn" | "en";
  changeLanguage: (newLang: "bn" | "en") => void;
}

export default function RiderPanel({
  orders,
  parcelBookings,
  onUpdateStatus,
  userAddress,
  appLang,
  changeLanguage
}: RiderPanelProps) {
  const [riderEarnings, setRiderEarnings] = useState<number>(350); // initial hypothetical Commission BDT
  const [riderDeliveries, setRiderDeliveries] = useState<number>(7);
  const [activeTab, setActiveTab] = useState<"assigned" | "finished">("assigned");

  // Filter orders that are not delivered yet
  const activeOrders = orders.filter(o => o.status !== "ডেলিভারি সম্পন্ন");
  const completedOrders = orders.filter(o => o.status === "ডেলিভারি সম্পন্ন");

  const activeParcels = parcelBookings.filter(p => p.status !== "পার্সেল সফলভাবে ডেলিভারি সম্পন্ন");
  const completedParcels = parcelBookings.filter(p => p.status === "পার্সেল সফলভাবে ডেলিভারি সম্পন্ন");

  // Accept/Assign and progress status simulation
  const handleProgressStatus = (id: string, type: string, currentStatus: string) => {
    let nextStatus = "";
    let options: any = {};

    if (type === "order") {
      if (currentStatus === "প্যাকিং চলছে") {
        nextStatus = "ডেলিভারি রাইডার রওনা দিয়েছেন";
        options = { eta: "১৫ মিনিট" };
      } else if (currentStatus === "ডেলিভারি রাইডার রওনা দিয়েছেন") {
        nextStatus = "ডেলিভারি সম্পন্ন";
        setRiderEarnings(prev => prev + 50); // ৳৫০ delivery fee
        setRiderDeliveries(prev => prev + 1);
      }
    } else if (type === "parcel") {
      if (currentStatus === "রাইডার পাঠানো হচ্ছে") {
        nextStatus = "তাত্ক্ষণিক রাইডার পথে আছে";
      } else if (currentStatus === "তাত্ক্ষণিক রাইডার পথে আছে") {
        nextStatus = "পার্সেল সফলভাবে ডেলিভারি সম্পন্ন";
        setRiderEarnings(prev => prev + 70); // ৳৭০ parcel delivery fee
        setRiderDeliveries(prev => prev + 1);
      }
    }

    if (nextStatus) {
      onUpdateStatus(id, type, nextStatus, options);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6 space-y-6 animate-fade-in">
      
      {/* Rider Header Dashboard */}
      <div className="bg-gradient-to-br from-emerald-950 to-teal-900 text-white rounded-3xl p-6 shadow-lg border border-emerald-800">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 border border-emerald-500/30">
              <Navigation className="h-6 w-6 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold tracking-tight">
                {translations[appLang].riderPanelTitle}
              </h1>
              <p className="text-emerald-200/80 text-xs md:text-sm font-semibold">
                {translations[appLang].riderDesc}
              </p>
            </div>
          </div>

          {/* Rider Stats in Header */}
          <div className="flex flex-wrap items-center gap-4 mt-2 md:mt-0">
            {/* Language Switch State */}
            <div className="bg-emerald-900/50 border border-emerald-800 rounded-2xl p-2.5 text-center min-w-[120px] text-white flex flex-col justify-center items-center gap-1.5">
              <span className="block text-[8.5px] text-emerald-300 font-bold uppercase tracking-wider">
                {appLang === "bn" ? "ভাষা সেটিংস" : "Language Settings"}
              </span>
              <div className="flex gap-1 bg-emerald-950/80 p-0.5 rounded-lg border border-emerald-800">
                <button
                  type="button"
                  id="rider-lang-bn"
                  onClick={() => changeLanguage("bn")}
                  className={`text-[9px] font-black px-2 py-1 rounded transition-all cursor-pointer ${
                    appLang === "bn" ? "bg-emerald-500 text-teal-950 font-bold shadow" : "text-emerald-300 hover:text-white"
                  }`}
                >
                  বাংলা
                </button>
                <button
                  type="button"
                  id="rider-lang-en"
                  onClick={() => changeLanguage("en")}
                  className={`text-[9px] font-black px-2 py-1 rounded transition-all cursor-pointer ${
                    appLang === "en" ? "bg-emerald-500 text-teal-950 font-bold shadow" : "text-emerald-300 hover:text-white"
                  }`}
                >
                  EN
                </button>
              </div>
            </div>

            <div className="bg-emerald-900/50 border border-emerald-800 rounded-2xl p-3 text-center min-w-28 text-white">
              <span className="block text-[10px] text-emerald-300 font-bold uppercase tracking-wider">
                {translations[appLang].todayEarnings}
              </span>
              <span className="text-lg font-bold">৳{riderEarnings} BDT</span>
            </div>
            <div className="bg-emerald-900/50 border border-emerald-800 rounded-2xl p-3 text-center min-w-28 text-white">
              <span className="block text-[10px] text-emerald-300 font-bold uppercase tracking-wider">
                {translations[appLang].deliveryTask}
              </span>
              <span className="text-lg font-bold">{riderDeliveries} {appLang === "bn" ? "টি" : "tasks"}</span>
            </div>
          </div>
        </div>

        {/* Vehicle metadata */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 pt-4 border-t border-emerald-850 text-xs text-emerald-200 font-semibold">
          <span className="flex items-center gap-1.5"><UserCheck className="h-3.5 w-3.5 text-emerald-400" /> রাইডার: আবু সাঈদ চৌধুরী</span>
          <span className="flex items-center gap-1.5"><Truck className="h-3.5 w-3.5 text-emerald-400" /> বাহন: বাজাজ ডিসকভার ১২৫ সিসি</span>
          <span className="flex items-center gap-1.5"><Activity className="h-3.5 w-3.5 text-emerald-400" /> স্ট্যাটাস: অন-ডিউটি (অ্যাক্টিভ)</span>
        </div>
      </div>

      {/* Tabs Selector */}
      <div className="flex border-b border-slate-100 text-xs">
        <button
          onClick={() => setActiveTab("assigned")}
          className={`px-6 py-3 font-bold cursor-pointer transition border-b-2 ${
            activeTab === "assigned" ? "border-emerald-600 text-emerald-700" : "border-transparent text-slate-400 hover:text-slate-650"
          }`}
        >
          চলমান ট্রিপস ({activeOrders.length + activeParcels.length})
        </button>

        <button
          onClick={() => setActiveTab("finished")}
          className={`px-6 py-3 font-bold cursor-pointer transition border-b-2 ${
            activeTab === "finished" ? "border-emerald-600 text-emerald-700" : "border-transparent text-slate-400 hover:text-slate-650"
          }`}
        >
          ইতিহাস / সম্পন্ন ({completedOrders.length + completedParcels.length})
        </button>
      </div>

      {/* LIST OF RUNNING DELIVERY TASKS */}
      {activeTab === "assigned" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Consumer Product Deliveries */}
          {activeOrders.length === 0 && activeParcels.length === 0 ? (
            <div className="col-span-full bg-white border border-slate-100 rounded-3xl p-10 text-center py-16 text-slate-400">
              <ShoppingBag className="h-10 w-10 mx-auto text-slate-300 mb-2.5" />
              <p className="text-xs font-semibold">আপনার এই মুহূর্তে কোনো সক্রিয় পণ্য ডেলিভারি এসাইন করা নেই।</p>
              <p className="text-[10px] text-slate-400">সুপার-অ্যাপ গ্রাহকরা পারচেজ টিম সম্পন্ন করলে এখানে অ্যাসাইন ট্রিপ হাজির হবে।</p>
            </div>
          ) : null}

          {/* Map through assigned Consumer Orders */}
          {activeOrders.map((o) => (
            <div key={o.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <div>
                    <span className="block text-[8px] text-slate-400 font-extrabold uppercase">অর্ডার ট্র্যাকিং কোড</span>
                    <span className="font-bold text-indigo-600 font-mono text-[11px]">{o.id}</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[8px] text-slate-400 font-extrabold uppercase">পেমেন্ট মেথড</span>
                    <span className="font-bold text-slate-800 text-[10px]">{o.paymentMethod === "wallet" ? "💳 ওয়ালেট (পেইড)" : "💵 ক্যাশ অন ডেলিভারি"}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <span className="text-[10px] text-slate-400 block font-bold">ডেলিভারি আইটেম তালিকা:</span>
                  <div className="font-semibold text-slate-800">
                    {o.items.map((i, idx) => (
                      <span key={idx} className="block mt-1">• {i.product.name} (x{i.quantity})</span>
                    ))}
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 font-medium">
                  <span className="font-bold text-slate-700">📍 গন্তব্য ঠিকানা:</span> {userAddress}
                </p>

                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-medium pt-1">
                  <Clock className="h-3.5 w-3.5 text-slate-500" />
                  <span>অর্ডার সময়: {new Date(o.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                </div>
              </div>

              {/* Delivery Driver Actions */}
              <div className="pt-3 border-t border-slate-50 flex items-center justify-between gap-3 text-xs">
                <div>
                  <span className="block text-[8px] text-slate-400 font-extrabold uppercase">ভাড়া কমিশন</span>
                  <span className="font-bold text-emerald-600">৳৫০ BDT</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleProgressStatus(o.id, "order", o.status)}
                    className={`px-4 py-2 text-[10px] font-black rounded-xl transition cursor-pointer text-white ${
                      o.status === "প্যাকিং চলছে" 
                        ? "bg-slate-900 hover:bg-slate-800" 
                        : "bg-emerald-600 hover:bg-emerald-550"
                    }`}
                  >
                    {o.status === "প্যাকিং চলছে" ? "🏍️ রওনা দিন (Start Trip)" : "✅ ডেলিভারি সম্পন্ন করুন"}
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Map through assigned Parcel bookings */}
          {activeParcels.map((p) => (
            <div key={p.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <div>
                    <span className="block text-[8px] text-slate-400 font-extrabold uppercase">পার্সেল ট্র্যাকিং কোড</span>
                    <span className="font-bold text-orange-600 font-mono text-[11px]">{p.id}</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[8px] text-slate-400 font-extrabold uppercase">পার্সেল ক্যাটাগরি</span>
                    <span className="font-bold text-slate-800 text-[10px]">{p.itemType} ({p.weight} কেজি)</span>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] text-slate-500">
                    <span className="font-bold text-rose-500">📍 পিকআপ পয়েন্ট (উৎস):</span> {p.pickupAddress}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    <span className="font-bold text-emerald-500">➔ ড্রপ পয়েন্ট (গন্তব্য):</span> {p.dropAddress}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-[10px] font-medium text-slate-400 pt-1">
                  <User className="h-3.5 w-3.5 text-slate-500" />
                  <span>গ্রাহক: {p.pickupName} • প্রাপক: {p.dropName}</span>
                </div>
              </div>

              {/* Parcel Delivery actions */}
              <div className="pt-3 border-t border-slate-50 flex items-center justify-between gap-3 text-xs">
                <div>
                  <span className="block text-[8px] text-slate-400 font-extrabold uppercase">পার্সেল কমিশন</span>
                  <span className="font-bold text-emerald-600">৳৭০ BDT</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleProgressStatus(p.id, "parcel", p.status)}
                    className={`px-4 py-2 text-[10px] font-black rounded-xl transition cursor-pointer text-white ${
                      p.status === "রাইডার পাঠানো হচ্ছে" 
                        ? "bg-amber-600 hover:bg-amber-550" 
                        : "bg-emerald-600 hover:bg-emerald-550"
                    }`}
                  >
                    {p.status === "রাইডার পাঠানো হচ্ছে" ? "🏍️ পার্সেল পিকআপ করুন" : "✅ পার্সেল ডেলিভারি করুন"}
                  </button>
                </div>
              </div>
            </div>
          ))}

        </div>
      )}

      {/* COMPLETED/HISTORY LIST */}
      {activeTab === "finished" && (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-800">সম্পন্ন ট্রিপের ইতিহাস</h2>
          <p className="text-xs text-slate-500 mb-4">আজকের ডিউটিতে আপনার দ্বারা সফলভাবে ডেলিভারি করা সকল কাস্টমার ডাটা লিস্ট।</p>

          {(completedOrders.length === 0 && completedParcels.length === 0) ? (
            <div className="text-center py-10 text-slate-400 text-xs italic">
              কোনো ট্রিপ ইতিহাস এই মুহূর্তে রেকর্ড নেই।
            </div>
          ) : (
            <div className="space-y-3 max-h-[350px] overflow-y-auto">
              {completedOrders.map((co) => (
                <div key={co.id} className="bg-slate-55 border border-slate-100 p-3.5 rounded-xl flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-slate-900">অর্ডার: {co.id}</p>
                    <p className="text-[10px] text-slate-400">ডেলিভারি সফল • ৳৫০ পারিশ্রমিক অর্জিত</p>
                  </div>
                  <CheckCircle className="h-5 w-5 text-emerald-600 font-bold" />
                </div>
              ))}

              {completedParcels.map((cp) => (
                <div key={cp.id} className="bg-slate-55 border border-slate-100 p-3.5 rounded-xl flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-slate-900">পার্সেল: {cp.id}</p>
                    <p className="text-[10px] text-slate-400">এক্সপ্রেস ডেলিভারি সফল • ৳৭০ পারিশ্রমিক অর্জিত</p>
                  </div>
                  <CheckCircle className="h-5 w-5 text-emerald-600 font-bold" />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
}
