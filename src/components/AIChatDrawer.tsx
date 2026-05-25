import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Send, X, Bot, Clock, Trash2, HelpCircle } from "lucide-react";

interface AIChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  walletBalance: number;
  onRefreshData: () => void;
}

export default function AIChatDrawer({ isOpen, onClose, walletBalance, onRefreshData }: AIChatDrawerProps) {
  const [messages, setMessages] = useState<Array<{ sender: "user" | "bot"; text: string; time: string }>>([
    {
      sender: "bot",
      text: "👋 আসসালামু আলাইকুম! আমি 'একতা স্টোর' এর বিশেষ স্মার্ট অ্যাসিস্ট্যান্ট।\n\nআমি আপনাকে পণ্য খুঁজে পেতে, বিকাশ ওয়ালেট ব্যালেন্স চেক করতে, অথবা ২১ মিনিট ডেলিভারি আপডেট জানতে সাহায্য করতে পারি। \n\nআপনার যেকোনো প্রশ্ন বাংলায় নিচে লিখতে পারেন!",
      time: new Date().toLocaleTimeString("bn-BD", { hour: "numeric", minute: "2-digit" })
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input;
    setInput("");
    const userTime = new Date().toLocaleTimeString("bn-BD", { hour: "numeric", minute: "2-digit" });

    setMessages((prev) => [...prev, { sender: "user", text: userText, time: userTime }]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/superapp/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: userText })
      });

      if (!response.ok) {
        throw new Error("API call failed");
      }

      const data = await response.json();
      const botTime = new Date().toLocaleTimeString("bn-BD", { hour: "numeric", minute: "2-digit" });
      
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: data.response, time: botTime }
      ]);
      onRefreshData(); // sync data if wallet changed
    } catch (err) {
      console.error(err);
      // Fallback response inside chat if server is sleeping
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "দুঃখিত, সার্ভারের সাথে যোগাযোগ করা যাচ্ছে না। দয়া করে ইন্টারনেট কানেকশন চেক করুন।",
          time: new Date().toLocaleTimeString("bn-BD", { hour: "numeric", minute: "2-digit" })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        sender: "bot",
        text: "চ্যাট ইতিহাস মুছে ফেলা হয়েছে। আমি আপনাকে কীভাবে সাহায্য করতে পারি?",
        time: new Date().toLocaleTimeString("bn-BD", { hour: "numeric", minute: "2-digit" })
      }
    ]);
  };

  const quickQuestions = [
    "বৃষ্টির দিনে কি ডেলিভারি খোলা থাকে?",
    "কাচ্চি বিরিয়ানি কত টাকা?",
    "বিকাশ দিয়ে কীভাবে রিচার্জ করব?",
    "এসি মেরামতের খরচ কত?"
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <React.Fragment>
          {/* Backdrop */}
          <motion.div
            id="ai-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 pointer-events-auto"
          />

          {/* Drawer Body */}
          <motion.div
            id="ai-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full md:w-[450px] bg-slate-900 text-white z-50 flex flex-col shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-slate-800 bg-slate-950 flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 bg-indigo-600 rounded-full flex items-center justify-center shadow-lg shadow-indigo-500/20">
                  <Sparkles className="h-4.5 w-4.5 text-white animate-pulse" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-indigo-450">একতা এআই অ্যাসিস্ট্যান্ট</h3>
                  <p className="text-xs text-slate-400 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 bg-indigo-550 rounded-full animate-ping"></span>
                    তাত্ক্ষণিক সহায়তা টিম
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  id="btn-clear-chat"
                  onClick={clearChat}
                  title="চ্যাট ক্লিন করুন"
                  className="p-1.5 text-slate-400 hover:text-red-400 transition"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
                <button
                  id="btn-close-ai"
                  onClick={onClose}
                  className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Wallet Quick view */}
            <div className="px-4 py-2 bg-slate-800/50 text-xs text-slate-300 flex justify-between items-center">
              <span>👛 একতা ওয়ালেট ব্যালেন্স: <strong>৳{walletBalance}</strong></span>
              <span className="text-[10px] bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded border border-indigo-500/20">
                AI Enabled
              </span>
            </div>

            {/* Message Area */}
            <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-4 no-scrollbar bg-slate-950/40">
              {messages.map((m, idx) => (
                <div key={idx} className={`flex gap-2.5 ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
                  {m.sender !== "user" && (
                    <div className="h-8 w-8 bg-slate-800 rounded-full flex items-center justify-center shrink-0 border border-slate-700">
                      <Bot className="h-4.5 w-4.5 text-indigo-400" />
                    </div>
                  )}

                  <div className="max-w-[85%]">
                    <div
                      className={`p-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                        m.sender === "user"
                          ? "bg-indigo-600 text-white rounded-tr-none"
                          : "bg-slate-800 text-slate-100 rounded-tl-none border border-slate-700/50"
                      }`}
                    >
                      {m.text}
                    </div>
                    <span className="text-[10px] text-slate-500 mt-1 block px-1 text-right">
                      {m.time}
                    </span>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-2.5 justify-start">
                  <div className="h-8 w-8 bg-slate-800 rounded-full flex items-center justify-center shrink-0">
                    <Bot className="h-4.5 w-4.5 text-indigo-400 animate-spin" />
                  </div>
                  <div className="bg-slate-800 text-slate-300 rounded-2xl rounded-tl-none p-3 max-w-[80%] border border-slate-700/50">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 bg-indigo-400 rounded-full animate-bounce"></span>
                      <span className="h-2 w-2 bg-indigo-400 rounded-full animate-bounce delay-100"></span>
                      <span className="h-2 w-2 bg-indigo-400 rounded-full animate-bounce delay-200"></span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Suggestions list */}
            <div className="p-3 border-t border-slate-800 bg-slate-900/60">
              <p className="text-[11px] text-slate-400 mb-2 flex items-center gap-1">
                <HelpCircle className="h-3 w-3 text-indigo-500" />
                সহজ সমাধান পেতে ট্যাপ করুন:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {quickQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setInput(q);
                    }}
                    className="text-xs bg-slate-800 text-slate-300 hover:text-white hover:bg-indigo-600/20 hover:border-indigo-500/30 px-2.5 py-1.5 rounded-lg border border-slate-700 transition duration-150 text-left cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSend} className="p-4 bg-slate-950 border-t border-slate-800 flex gap-2">
              <input
                id="input-ai-query"
                type="text"
                placeholder="বাংলায় যেকোনো প্রশ্ন জিজ্ঞেস করুন..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-slate-900 border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm focus:outline-none placeholder-slate-500 text-white transition duration-150"
              />
              <button
                id="btn-send-ai-query"
                type="submit"
                disabled={!input.trim() || isLoading}
                className="bg-indigo-600 hover:bg-indigo-500 text-white p-3 rounded-xl font-bold transition flex items-center justify-center disabled:opacity-50 disabled:hover:bg-indigo-600 cursor-pointer"
              >
                <Send className="h-4.5 w-4.5" />
              </button>
            </form>
          </motion.div>
        </React.Fragment>
      )}
    </AnimatePresence>
  );
}
