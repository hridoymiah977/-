import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, MapPin, Search, Compass, Navigation } from "lucide-react";

interface LocationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentAddress: string;
  onSaveAddress: (address: string) => void;
}

export default function LocationDrawer({ isOpen, onClose, currentAddress, onSaveAddress }: LocationDrawerProps) {
  const [addressInput, setAddressInput] = useState(currentAddress);

  const savedLocations = [
    { title: "🏠 বাসা (Home)", address: "হাউজ ৪, রোড ৫, গুলশান-২, ঢাকা-১২১২" },
    { title: "💼 অফিস (Office)", address: "ওরাসিস ক্যাপিটাল আইকন টাওয়ার, গুলশান-১, ঢাকা" },
    { title: "🌳 ধানমন্ডি পার্ক", address: "রোড ২/এ, ধানমন্ডি লেক সাইড, ঢাকা-১২০৯" },
    { title: "🎓 ঢাকা বিশ্ববিদ্যালয়", address: "কার্জন হল রোড, ঢাকা" }
  ];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (addressInput.trim() !== "") {
      onSaveAddress(addressInput);
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <React.Fragment>
          {/* Backdrop */}
          <motion.div
            id="loc-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50 pointer-events-auto"
          />

          {/* Bottom Sheet for Mobile / Center Modal for Desktop */}
          <motion.div
            id="loc-drawer"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 180 }}
            className="fixed inset-x-0 bottom-0 max-h-[85vh] bg-white rounded-t-3xl z-50 shadow-2xl overflow-y-auto flex flex-col p-5 mx-auto max-w-lg text-slate-800"
          >
            {/* Grab handle */}
            <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-4" />

            {/* Header */}
            <div className="pb-3 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h3 className="font-display font-bold text-lg text-slate-900 flex items-center gap-1.5">
                  <MapPin className="h-5 w-5 text-indigo-600 animate-bounce" />
                  ডেলিভারি ঠিকানা পরিবর্তন
                </h3>
                <p className="text-xs text-slate-400">খাবার ও পণ্য সঠিকভাবে পৌঁছাতে লোকেশন নির্বাচন করুন</p>
              </div>
              <button
                id="btn-close-loc"
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
              >
                <X className="h-5.5 w-5.5" />
              </button>
            </div>

            {/* Form to type address */}
            <form onSubmit={handleSave} className="my-5 space-y-4">
              <div className="relative">
                <input
                  id="input-delivery-address"
                  type="text"
                  placeholder="সম্পূর্ণ ঠিকানা লিখুন..."
                  value={addressInput}
                  onChange={(e) => setAddressInput(e.target.value)}
                  className="w-full pl-4 pr-12 py-3.5 border border-slate-200 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 rounded-xl focus:outline-none text-sm transition"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-indigo-600 text-white rounded-lg p-2 hover:bg-indigo-500 cursor-pointer transition"
                >
                  <Navigation className="h-4 w-4" />
                </button>
              </div>

              {/* Fast GPS mock */}
              <button
                id="btn-gps-locate"
                type="button"
                onClick={() => {
                  setAddressInput("রোড ৪৩, গুলশান লেক ভিউ সোসাইটি, বারিধারা, ঢাকা-২১০৩");
                }}
                className="w-full py-3 bg-slate-50 border border-slate-200 hover:border-indigo-300 text-indigo-700 font-bold transition rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <Compass className="h-4 w-4 animate-spin delay-200" />
                জিপিএস ব্যবহার করে বর্তমান অবস্থান নিন
              </button>
            </form>

            {/* Save locations lists */}
            <div className="space-y-3.5 pb-6">
              <h4 className="text-xs uppercase font-extrabold tracking-wider text-slate-400">আমার সংরক্ষিত এলাকা সমূহ</h4>

              <div className="space-y-2">
                {savedLocations.map((loc, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      onSaveAddress(loc.address);
                      onClose();
                    }}
                    className="w-full p-3 bg-white hover:bg-indigo-50/55 rounded-xl border border-slate-100 hover:border-indigo-200 text-left transition flex items-start gap-3 cursor-pointer group"
                  >
                    <div className="h-8 w-8 bg-slate-100 group-hover:bg-indigo-100 group-hover:text-indigo-700 rounded-full flex items-center justify-center text-slate-500 text-sm shrink-0">
                      📍
                    </div>
                    <div>
                      <h5 className="font-bold text-xs text-slate-800">{loc.title}</h5>
                      <p className="text-xs text-slate-500 mt-1">{loc.address}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </React.Fragment>
      )}
    </AnimatePresence>
  );
}
