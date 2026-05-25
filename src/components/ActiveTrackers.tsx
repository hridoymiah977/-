import React from "react";
import { ShoppingBag, Car, Truck, Wrench, ArrowRight, Play, CheckCircle2, PhoneCall } from "lucide-react";
import { Order, CarBooking, ParcelBooking, ServiceBooking } from "../types";

interface ActiveTrackersProps {
  orders: Order[];
  carBookings: CarBooking[];
  parcelBookings: ParcelBooking[];
  serviceBookings: ServiceBooking[];
  onOpenProfile: () => void;
  onDeliverOrder?: (orderId: string) => Promise<any>;
  onSelectTracker: (type: "order" | "car" | "parcel" | "service", data: any) => void;
}

export default function ActiveTrackers({
  orders,
  carBookings,
  parcelBookings,
  serviceBookings,
  onOpenProfile,
  onDeliverOrder,
  onSelectTracker
}: ActiveTrackersProps) {
  // Grab the most recent active ones
  const activeOrder = orders[0];
  const activeCar = carBookings[0];
  const activeParcel = parcelBookings[0];
  const activeService = serviceBookings[0];

  const hasAny = activeOrder || activeCar || activeParcel || activeService;

  if (!hasAny) return null;

  return (
    <div className="mx-4 mb-4 mt-2 space-y-2.5">
      <div className="flex justify-between items-center px-1">
        <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate-400">রিয়েল-টাইম ট্র্যাকিং খাতা (চলমান কার্যক্রম)</h3>
        <button
          id="btn-trackers-history"
          onClick={onOpenProfile}
          className="text-xs text-indigo-600 hover:text-indigo-505 font-bold transition flex items-center gap-0.5"
        >
          সব দেখুন
          <ArrowRight className="h-3 w-3" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Dynamic Product/Food Order Tracker */}
        {activeOrder && (
          <div 
            onClick={(e) => {
              if ((e.target as HTMLElement).closest("button")) return;
              onSelectTracker("order", activeOrder);
            }}
            className="p-4 rounded-2xl bg-white border border-slate-100 hover:border-indigo-200 shadow-sm flex items-start gap-4 transition relative overflow-hidden cursor-pointer transform hover:scale-[1.01] hover:shadow-md group duration-150"
          >
            <div className="absolute top-0 right-0 h-1 bg-indigo-600 w-full" />
            <div className="h-10 w-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-indigo-100 transition-all">
              <ShoppingBag className="h-5 w-5 animate-bounce" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-xs text-slate-800 flex items-center gap-1.5">
                    ডেলিভারি ট্র্যাকার • ২১ মিনিট
                    <span className="text-[9px] text-indigo-600 bg-indigo-50 border border-indigo-100 px-1 py-0.2 rounded font-black tracking-tight select-none opacity-80 group-hover:opacity-100 transition-opacity">🗺️ ম্যাপ</span>
                  </h4>
                </div>
                <span className="text-[10px] uppercase font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100">
                  {activeOrder.status}
                </span>
              </div>
              <p className="text-[11px] text-slate-600 truncate mt-1">
                অর্ডার: <strong>{activeOrder.id}</strong> ({activeOrder.items.length}টি আইটেম)
              </p>
              
              {/* Progress visual bar */}
              <div className="w-full h-1.5 bg-slate-100 rounded-full mt-3 overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    activeOrder.status === "ডেলিভারি সম্পন্ন" || activeOrder.status === "Delivered"
                      ? "bg-emerald-550 w-full"
                      : activeOrder.status.includes("রওনা")
                        ? "bg-indigo-600 w-4/5"
                        : "bg-indigo-600 w-1/3 animate-pulse"
                  }`} 
                />
              </div>

              {/* Instant deliver action manual bypass button */}
              {onDeliverOrder && activeOrder.status !== "ডেলিভারি সম্পন্ন" && activeOrder.status !== "Delivered" && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeliverOrder(activeOrder.id);
                  }}
                  className="mt-3.5 w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 hover:text-indigo-800 border border-indigo-100 hover:border-indigo-200 py-1.5 px-3 rounded-lg text-[10px] font-bold transition flex items-center justify-center gap-1 cursor-pointer transform hover:scale-[1.01] active:scale-95 duration-150"
                >
                  ⚡ ডেলিভারি সম্পন্ন করুন (Simulate Completed)
                </button>
              )}
            </div>
          </div>
        )}

        {/* Dynamic Rental Car Tracker */}
        {activeCar && (
          <div 
            onClick={() => onSelectTracker("car", activeCar)}
            className="p-4 rounded-2xl bg-white border border-slate-100 hover:border-amber-200 shadow-sm flex items-start gap-4 transition relative overflow-hidden cursor-pointer transform hover:scale-[1.01] hover:shadow-md group duration-150"
          >
            <div className="absolute top-0 right-0 h-1 bg-amber-500 w-full" />
            <div className="h-10 w-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-amber-100 transition-all">
              <Car className="h-5 w-5 animate-pulse" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <h4 className="font-bold text-xs text-slate-800 flex items-center gap-1.5">
                  রেন্টাল ক্যাব বুকিং
                  <span className="text-[9px] text-amber-600 bg-amber-50 border border-amber-100 px-1 py-0.2 rounded font-black tracking-tight select-none opacity-80 group-hover:opacity-100 transition-opacity">🗺️ ম্যাপ</span>
                </h4>
                <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                  {activeCar.status}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 truncate mt-1">
                গাড়ি: <strong>{activeCar.carName}</strong> • রোড: {activeCar.pickupAddress.slice(0, 20)}...
              </p>
              <div className="flex items-center justify-between mt-2.5 bg-slate-50 p-1.5 rounded-lg border border-slate-100">
                <span className="text-[10px] text-slate-500 font-medium">👨‍✈️ রায়হান: {activeCar.driverPhone}</span>
                <span className="text-[10px] font-bold text-slate-800 font-mono">{activeCar.licensePlate}</span>
              </div>
            </div>
          </div>
        )}

        {/* Dynamic Parcel Tracker */}
        {activeParcel && (
          <div 
            onClick={() => onSelectTracker("parcel", activeParcel)}
            className="p-4 rounded-2xl bg-white border border-slate-100 hover:border-blue-200 shadow-sm flex items-start gap-4 transition relative overflow-hidden cursor-pointer transform hover:scale-[1.01] hover:shadow-md group duration-150"
          >
            <div className="absolute top-0 right-0 h-1 bg-blue-500 w-full" />
            <div className="h-10 w-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-blue-100 transition-all">
              <Truck className="h-5 w-5 animate-pulse" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <h4 className="font-bold text-xs text-slate-850 flex items-center gap-1.5">
                  পার্সেল পাঠানো হচ্ছে
                  <span className="text-[9px] text-blue-600 bg-blue-50 border border-blue-100 px-1 py-0.2 rounded font-black tracking-tight select-none opacity-80 group-hover:opacity-100 transition-opacity">🗺️ ম্যাপ</span>
                </h4>
                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                  {activeParcel.status}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 truncate mt-1">
                আইডি: <strong>{activeParcel.id}</strong> • গন্তব্য: {activeParcel.dropAddress.slice(0, 25)}
              </p>
              <div className="w-full h-1 bg-slate-100 rounded-full mt-3 overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full w-1/4 animate-pulse" />
              </div>
            </div>
          </div>
        )}

        {/* Dynamic Home Service Tracker */}
        {activeService && (
          <div 
            onClick={() => onSelectTracker("service", activeService)}
            className="p-4 rounded-2xl bg-white border border-slate-100 hover:border-purple-200 shadow-sm flex items-start gap-4 transition relative overflow-hidden cursor-pointer transform hover:scale-[1.01] hover:shadow-md group duration-150"
          >
            <div className="absolute top-0 right-0 h-1 bg-purple-500 w-full" />
            <div className="h-10 w-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-purple-100 transition-all">
              <Wrench className="h-5 w-5 animate-pulse" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <h4 className="font-bold text-xs text-slate-800 flex items-center gap-1.5">
                  বাসা-বাড়ি টেকনিশিয়ান
                  <span className="text-[9px] text-purple-600 bg-purple-50 border border-purple-100 px-1 py-0.2 rounded font-black tracking-tight select-none opacity-80 group-hover:opacity-100 transition-opacity">🗺️ ম্যাপ</span>
                </h4>
                <span className="text-[10px] font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">
                  {activeService.status}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 truncate mt-1">
                সার্ভিস: <strong>{activeService.serviceName}</strong> • {activeService.date} ({activeService.timeSlot})
              </p>
              <div className="flex items-center justify-between mt-2.5 bg-slate-50 p-1.5 rounded-lg border">
                <span className="text-[10px] text-slate-500">👨‍🔧 হাসিবুর রহমান: {activeService.expertPhone}</span>
                <span className="text-[9px] bg-purple-50 text-purple-600 font-bold px-1.5 py-0.2 rounded-full border flex items-center gap-0.5">ভেরিফায়েড</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
