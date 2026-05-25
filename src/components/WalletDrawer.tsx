import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Landmark, CreditCard, ChevronRight, CheckCircle2, AlertCircle, PlusCircle } from "lucide-react";

interface WalletDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  balance: number;
  transactions: Array<{ id: string; type: "deposit" | "expense"; amount: number; date: string; label: string }>;
  onDeposit: (amount: number, method: string) => Promise<boolean>;
}

export default function WalletDrawer({ isOpen, onClose, balance, transactions, onDeposit }: WalletDrawerProps) {
  const [depositAmount, setDepositAmount] = useState("");
  const [selectedMethod, setSelectedMethod] = useState("bKash");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successInfo, setSuccessInfo] = useState("");

  const handleDepositSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessInfo("");
    const amt = Number(depositAmount);
    if (!depositAmount || isNaN(amt) || amt <= 0) {
      setErrorMessage("দয়া করে সঠিক অংকের টাকা লিখুন (৳১ - ৳৫০০০)");
      return;
    }
    if (amt > 50000) {
      setErrorMessage("একবারে সর্বোচ্চ ৳৫০,০০০ পর্যন্ত রিচার্জ করা সম্ভব।");
      return;
    }

    setIsSubmitting(true);
    try {
      const ok = await onDeposit(amt, selectedMethod);
      if (ok) {
        setSuccessInfo(`৳${amt} সফলভাবে আপনার একতা ওয়ালেটে প্রসেস করা হয়েছে!`);
        setDepositAmount("");
      } else {
        setErrorMessage("টাকা রিচার্জ ব্যর্থ হয়েছে। অনুগ্রহ করে পুনরায় চেষ্টা করুন।");
      }
    } catch (err) {
      setErrorMessage("সংযোগ বিচ্ছিন্ন হয়েছে। আবার চেষ্টা করুন।");
    } finally {
      setIsSubmitting(false);
    }
  };

  const rechargePresets = [100, 500, 1000, 2000, 5000];

  return (
    <AnimatePresence>
      {isOpen && (
        <React.Fragment>
          {/* Backdrop */}
          <motion.div
            id="wallet-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-50 pointer-events-auto"
          />

          {/* Drawer Body */}
          <motion.div
            id="wallet-drawer"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 180 }}
            className="fixed inset-x-0 bottom-0 max-h-[92vh] md:max-h-[85vh] bg-white rounded-t-3xl z-50 shadow-2xl overflow-y-auto flex flex-col pt-4 mx-auto max-w-lg text-slate-800"
          >
            {/* Grab handle for sheet feel */}
            <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-4" />

            {/* Header */}
            <div className="px-5 pb-3 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h3 className="font-display font-bold text-lg text-slate-900">একতা ওয়ালেট (Ekota Wallet)</h3>
                <p className="text-xs text-slate-500">তাত্ক্ষণিক পেমেন্ট ও প্রিমিয়াম ক্যাশব্যাক</p>
              </div>
              <button
                id="btn-close-wallet"
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
              >
                <X className="h-5.5 w-5.5" />
              </button>
            </div>

            {/* Main Visual Balance */}
            <div className="mx-5 my-4 p-5 rounded-3xl bg-gradient-to-br from-indigo-700 to-slate-900 text-white shadow-xl shadow-indigo-600/10 flex flex-col justify-between overflow-hidden relative border border-indigo-100/10">
              <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none transform translate-x-4 -translate-y-4">
                <Landmark className="h-32 w-32" />
              </div>

              <div>
                <span className="text-xs uppercase text-indigo-200/90 tracking-widest font-medium">বর্তমান ব্যালেন্স</span>
                <h2 className="text-3xl font-display font-black tracking-tight mt-1">৳{balance.toLocaleString("bn-BD")}</h2>
              </div>

              <div className="mt-6 flex justify-between items-center text-[11px] text-indigo-150 bg-white/10 p-2.5 rounded-xl backdrop-blur-sm">
                <span>Ekota Premium Card • 8728-552</span>
                <span className="uppercase text-white font-semibold">Active</span>
              </div>
            </div>

            {/* Deposit Box */}
            <div className="px-5 py-3">
              <h4 className="font-bold text-sm text-slate-800 mb-3 flex items-center gap-2">
                <PlusCircle className="h-4.5 w-4.5 text-indigo-600" />
                তাত্ক্ষণিক ওয়ালেট রিচার্জ করুন
              </h4>

              {errorMessage && (
                <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-xs border border-red-100 flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0 text-red-500" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {successInfo && (
                <div className="mb-4 p-3 rounded-lg bg-green-50 text-green-700 text-xs border border-green-100 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-green-500" />
                  <span>{successInfo}</span>
                </div>
              )}

              <form onSubmit={handleDepositSubmit} className="space-y-4">
                {/* Method selector */}
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { name: "bKash", label: "বিকাশ", color: "bg-pink-500/10 border-pink-300 text-pink-700", actColor: "bg-pink-600 text-white border-pink-600" },
                    { name: "Nagad", label: "নগদ", color: "bg-orange-500/10 border-orange-300 text-orange-700", actColor: "bg-orange-600 text-white border-orange-600" },
                    { name: "Bank/Card", label: "কার্ড", color: "bg-blue-500/10 border-blue-300 text-blue-700", actColor: "bg-blue-600 text-white border-blue-600" }
                  ].map((m) => {
                    const active = selectedMethod === m.name;
                    return (
                      <button
                        key={m.name}
                        id={`method-${m.name}`}
                        type="button"
                        onClick={() => setSelectedMethod(m.name)}
                        className={`py-2 px-3 text-xs font-semibold rounded-xl border text-center transition cursor-pointer ${
                          active ? m.actColor : m.color + " hover:bg-slate-50"
                        }`}
                      >
                        {m.label}
                      </button>
                    );
                  })}
                </div>

                {/* Amount and presets */}
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">৳</span>
                  <input
                    id="input-topup-amount"
                    type="number"
                    placeholder="টাকার পরিমাণ লিখুন..."
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    className="w-full pl-8 pr-16 py-3 border border-slate-200 focus:border-indigo-600 rounded-xl focus:outline-none text-sm transition"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400">টাকা</span>
                </div>

                {/* Preset shortcuts */}
                <div className="flex flex-wrap gap-1.5">
                  {rechargePresets.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setDepositAmount(preset.toString())}
                      className="text-xs bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 px-3 py-1.5 rounded-lg text-slate-600 font-medium transition cursor-pointer"
                    >
                      +৳{preset}
                    </button>
                  ))}
                </div>

                <button
                  id="btn-confirm-topup"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl text-sm transition shadow-lg shrink-0 flex items-center justify-center gap-1 cursor-pointer"
                >
                  {isSubmitting ? "প্রসেস হচ্ছে..." : `৳${depositAmount || '০'} রিচার্জ কনফার্ম করুন`}
                </button>
              </form>
            </div>

            {/* Transactions History List */}
            <div className="flex-1 p-5 border-t border-slate-100 bg-slate-50/50">
              <h4 className="font-bold text-sm text-slate-800 mb-3">লেনদেন খতিয়ান (Transaction Logs)</h4>

              <div className="space-y-3">
                {transactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="p-3.5 rounded-xl bg-white border border-slate-100/80 shadow-sm flex items-center justify-between hover:bg-slate-50/20 transition"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold ${
                        tx.type === "deposit" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                      }`}>
                        {tx.type === "deposit" ? "IN" : "OUT"}
                      </div>
                      <div>
                        <h5 className="font-semibold text-xs text-slate-800">{tx.label}</h5>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          {new Date(tx.date).toLocaleDateString("bn-BD", { year: "numeric", month: "long", day: "numeric" })}  •  {new Date(tx.date).toLocaleTimeString("bn-BD", { hour: "numeric", minute: "2-digit" })}
                        </p>
                      </div>
                    </div>
                    <span className={`text-sm font-bold font-display ${
                      tx.type === "deposit" ? "text-green-600" : "text-red-500"
                    }`}>
                      {tx.type === "deposit" ? "+" : "-"}৳{tx.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </React.Fragment>
      )}
    </AnimatePresence>
  );
}
