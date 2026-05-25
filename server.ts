import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Initialize Gemini Client safely
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  try {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini API connection established successfully.");
  } catch (err) {
    console.error("Failed to initialize Gemini Client:", err);
  }
} else {
  console.log("GEMINI_API_KEY environment variable is not defined. AI Assistant will operate in helper fallback mode.");
}

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory Database representing state
const db = {
  wallet: {
    balance: 1500, // Starting BDT 1500
    transactions: [
      { id: "tx_1", type: "deposit", amount: 1500, date: "2026-05-24T12:00:00Z", label: "স্বাগতম বোনাস" }
    ]
  },
  orders: [] as any[],
  carBookings: [] as any[],
  parcelBookings: [] as any[],
  serviceBookings: [] as any[],
  notifications: [
    { id: "notif_1", title: "একতা স্টোরে স্বাগতম!", body: "আপনার ওয়ালেটে ৳১,৫০০ স্বাগতম বোনাস জমা দেওয়া হয়েছে।", time: "এখনই", read: false },
    { id: "notif_2", title: "আজকের বিশেষ অফার 🛒", body: "গ্রোসারি অর্ডারে EKOTA20 কোডটি ব্যবহার করে ২০% ছাড় পান!", time: "১০ মিনিট আগে", read: false }
  ],
  categories: [
    { id: "grocery", name: "গ্রোসারি", icon: "🛒", count: "১২টি পণ্য", desc: "চাল, ডাল, সতেজ শাকসবজি ও তেল" },
    { id: "food", name: "খাবার", icon: "🍲", count: "৮টি খাবার", desc: "সেরা রেস্টুরেন্টের বিরিয়ানি ও ফাস্টফুড" },
    { id: "fashion", name: "ফ্যাশন", icon: "👗", count: "১০টি কালেকশন", desc: "পাঞ্জাবি, জামদানি ও আধুনিক পোশাক" },
    { id: "medicine", name: "ওষুধ", icon: "💊", count: "৭টি ওষুধ", desc: "প্যারাসিটামল ও প্রয়োজনীয় মেডিকেল কিটস" },
    { id: "car", name: "রেন্টাল কার", icon: "🚕", count: "৫টি গাড়ি", desc: "অভিজ্ঞ ড্রাইভারসহ এসি কার বুকিং" },
    { id: "parcel", name: "পার্সেল", icon: "📦", count: "তাত্ক্ষণিক", desc: "শহরের যেকোনো স্থানে পার্সেল ডেলিভারি" },
    { id: "service", name: "বাসা-বাড়ি সার্ভিস", icon: "🏠", count: "৯টি সার্ভিস", desc: "প্লাম্বার, ইলেকট্রিশিয়ান ও এসি মেরামত" }
  ],
  products: {
    grocery: [
      { id: "g_1", name: "মিনিকেট চাল প্রিমিয়াম (৫ কেজি)", price: 340, rating: 4.8, img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=300&q=80", unit: "প্যাক", tag: "Grocery", stock: 25, desc: "উচ্চমানের মিহি দানাদার সুগন্ধি মিনিকেট চাল।" },
      { id: "g_2", name: "রুপচাঁদা সয়াবিন তেল (২ লিটার)", price: 330, rating: 4.9, img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=300&q=80", unit: "বোতল", tag: "Grocery", stock: 18, desc: "হৃদযন্ত্রের সুরক্ষায় গুণগত মানের সয়াবিন তেল।" },
      { id: "g_3", name: "দেশি মসুর ডাল প্রিমিয়াম (১ কেজি)", price: 130, rating: 4.7, img: "https://images.unsplash.com/photo-1547058881-aa0edd92aab3?auto=format&fit=crop&w=300&q=80", unit: "কেজি", tag: "Grocery", stock: 30, desc: "দেশি খাঁটি মসুর ডাল, রান্না হয় দ্রুত এবং সুস্বাদু।" },
      { id: "g_4", name: "দেশি পেঁয়াজ লাল (১ কেজি)", price: 65, rating: 4.5, img: "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=300&q=80", unit: "কেজি", tag: "Grocery", stock: 50, desc: "ঝাঁঝালো এবং বাছাইকৃত তাজা দেশি পেঁয়াজ।" },
      { id: "g_5", name: "অর্গানিক আলুর প্যাক (২ কেজি)", price: 80, rating: 4.6, img: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=300&q=80", unit: "প্যাক", tag: "Grocery", stock: 40, desc: "রাসায়নিক ছাড়াই উৎপাদিত তাজা লাল আলু।" },
      { id: "g_6", name: "আড়ং তরল দুধ (১ লিটার)", price: 95, rating: 4.9, img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=300&q=80", unit: "প্যাকেট", tag: "Grocery", stock: 15, desc: "১০০% খাঁটি ও পাস্তুরিত তরল গরুর দুধ।" }
    ],
    food: [
      { id: "f_1", name: "পুরান ঢাকার ঐতিহ্যবাহী কাচ্চি বিরিয়ানি (হাফ)", price: 220, rating: 4.9, img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=300&q=80", unit: "প্লেট", tag: "Food", time: "২০ মিনিট", desc: "খাসির জম্পেশ মাংস ও বাসমতি চালের খাঁটি ঘি-এর সুস্বাদু কাচ্চি বিরিয়ানি।" },
      { id: "f_2", name: "চিজি ডাবল ডেকার বিফ বার্গার", price: 180, rating: 4.8, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80", unit: "পিস", tag: "Food", time: "১৫ মিনিট", desc: "জুসি বিফ প্যাটি, চিজ ও সিক্রেট সসের দারুণ এক বার্গার।" },
      { id: "f_3", name: "চিকেন তন্দুরি রুটি কম্বো", price: 150, rating: 4.6, img: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=300&q=80", unit: "সেট", tag: "Food", time: "২৫ মিনিট", desc: "১ পিস স্পাইসি তন্দুরি চিকেন এবং ২টি নরম মাখন রুটি।" },
      { id: "f_4", name: "খাঁটি গরুর মাংসের ভোনা খিচুড়ি", price: 190, rating: 4.7, img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=300&q=80", unit: "প্লেট", tag: "Food", time: "২০ মিনিট", desc: "সরিষার তেলে রান্না করা ভুনা খিচুড়ি সাথে নরম তুলতুলে সুস্বাদু গরুর ভোনা।" },
      { id: "f_5", name: "স্পেশাল টক-ঝাল ফুচকা প্ল্যাটার", price: 80, rating: 4.5, img: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=300&q=80", unit: "প্ল্যাটার", tag: "Food", time: "১০ মিনিট", desc: "মুচমুচে ২০টি ফুচকা সাথে সুস্বাদু তেঁতুলের হালকা ও মিষ্টি ঘন টক।" }
    ],
    fashion: [
      { id: "sh_1", name: "রয়্যাল এমব্রয়ডারি কটন পাঞ্জাবি (সবুজ)", price: 1250, rating: 4.8, img: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=300&q=80", unit: "টি", tag: "Fashion", desc: "ঈদুল ফিতর বা যেকোনো উৎসবে পড়ার উপযোগী আরামদায়ক এমব্রয়ডারি পাঞ্জাবি।" },
      { id: "sh_2", name: "ঐতিহ্যবাহী ঢাকাই জামদানি শাড়ি (লাল)", price: 4200, rating: 4.9, img: "https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&w=300&q=80", unit: "টি", tag: "Fashion", desc: "বাঙালি নারীদের আভিজাত্য প্রকাশের জন্য লাল জামদানি শাড়ি।" },
      { id: "sh_3", name: "প্রিমিয়াম কটন কমফোর্ট ক্যাজুয়াল টি-শার্ট", price: 350, rating: 4.5, img: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=300&q=80", unit: "টি", tag: "Fashion", desc: "১০০% এক্সপোর্ট কোয়ালিটি নরম সুতি কাপড়ের ক্যাজুয়াল টি-শার্ট।" },
      { id: "sh_4", name: "ডিজাইনার রেডিমেড লেডিস সালোয়ার কামিজ", price: 1650, rating: 4.6, img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=300&q=80", unit: "সেট", tag: "Fashion", desc: "আধুনিক ডিজাইনের সুন্দর ও রুচিশীল কামিজ থ্রি-পিস সেট।" }
    ],
    medicine: [
      { id: "m_1", name: "নাপা এক্সট্রা ৫০০ মি.গ্রা. (১০০ পিস)", price: 250, rating: 4.9, img: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=300&q=80", unit: "বক্স", tag: "Medicine", desc: "জ্বর এবং মাঝারি ব্যথানাশক হিসেবে বহুল ব্যবহৃত প্যারাসিটামল।" },
      { id: "m_2", name: "অ্যান্টাসিড চিবিয়ে খাওয়ার ট্যাবলেট (১০০ পিস)", price: 150, rating: 4.7, img: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=300&q=80", unit: "বক্স", tag: "Medicine", desc: "অতিরিক্ত অ্যাসিডিটি ও বুক জ্বালাপোড়ায় দ্রুত কার্যকারী ফর্মুলা।" },
      { id: "m_3", name: "সেকলো ২০ মি.গ্রা. ওমেপ্রাজল (১০০ পিস)", price: 500, rating: 4.8, img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=300&q=80", unit: "বক্স", tag: "Medicine", desc: "গ্যাস্ট্রিক আলসার এবং টক ঢেকুর নিরাময়কারী কার্যকরী ওমেপ্রাজল।" },
      { id: "m_4", name: "ওরস্যালাইন-এন ওর্যাল রিহাইড্রেশন সল্ট", price: 60, rating: 4.9, img: "https://images.unsplash.com/photo-1607619056574-7b8f30413b86?auto=format&fit=crop&w=300&q=80", unit: "১০ প্যাক", tag: "Medicine", desc: "শরীরে পানিশূন্যতা ও ডায়রিয়া দূরীকরণে বিশ্ব স্বাস্থ্য সংস্থা অনুমোদিত স্যালাইন।" }
    ],
    car: [
      { id: "c_1", name: "টয়োটা করোলা সেডান এসি কার", price: 450, rating: 4.8, img: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=300&q=80", unit: "ঘণ্টা", tag: "Rental Car", type: "Sedan", seat: "৪ জন", desc: "পরিবারের সাথে আরামদায়ক ভ্রমণের জন্য সাশ্রয়ী ৫ সিটের ৪ দরজা বিশিষ্ট সেডান।" },
      { id: "c_2", name: "টয়োটা প্রাডো আল্ট্রা লাক্সারি SUV", price: 950, rating: 4.9, img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=300&q=80", unit: "ঘণ্টা", tag: "Rental Car", type: "SUV", seat: "৭ জন", desc: "ভিআইপি প্রোটোকল কিংবা যেকোনো অফরোড ট্যুরে আভিজাত্যের রাজা টয়োটা প্রাডো।" },
      { id: "c_3", name: "টয়োটা হাইয়েস মাইক্রোবাস এসি", price: 650, rating: 4.7, img: "https://images.unsplash.com/photo-1560958089-b8a1929ced61?auto=format&fit=crop&w=300&q=80", unit: "ঘণ্টা", tag: "Rental Car", type: "Microbus", seat: "১২ জন", desc: "অফিস বা পিকনিকের বড় গ্রুপের যাতায়াতের জন্য বড় ও পরিষ্কার মাইক্রোবাস।" }
    ],
    service: [
      { id: "s_1", name: "দক্ষ বাসা-বাড়ি ইলেকট্রিশিয়ান", price: 250, rating: 4.9, img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=300&q=80", unit: "ভিজিট", tag: "Home Service", group: "ইলেকট্রিক্যাল", desc: "ফ্যান, লাইট, ওয়্যারিং মেরামত অথবা শর্ট সার্কিট সমস্যার তাৎক্ষণিক নিরাপদ সমাধান।" },
      { id: "s_2", name: "পেশাদার প্লাম্বিং ও পাইপ রিপেয়ার", price: 200, rating: 4.7, img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=300&q=80", unit: "ভিজিট", tag: "Home Service", group: "প্লাম্বিং", desc: "বেসিন, পানির লাইন মেরামত কারিগর। আধুনিক যন্ত্রপাতি নিয়ে আপনার দোরগোড়ায়।" },
      { id: "s_3", name: "প্রফেশনাল এসি সার্ভিস ও গ্যাস চার্জিং", price: 600, rating: 4.8, img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=300&q=80", unit: "সার্ভিস", tag: "Home Service", group: "এসি সার্ভিস", desc: "এসি ঠান্ডা না হওয়া পানির ফোটা এবং গ্যাস লিকেজ নিখুঁত সার্ভিসিং ও রিচার্জ।" },
      { id: "s_4", name: "ঘরবাড়ি ও সোফা গভীর ক্লিনিং", price: 799, rating: 4.6, img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=300&q=80", unit: "রুম", tag: "Home Service", group: "ক্লিনিং", desc: "ভ্যাকুয়াম ক্লিনার ও তরল জীবাণুনাশক ব্যবহারের মাধ্যমে ঘরবাড়ির ধুলো ও ময়লা গভীর পরিষ্কার।" }
    ]
  }
};

// 1. GET ALL STATE (CATEGORIES, ALL PRODUCTS, NOTIFICATIONS, WALLET)
app.get("/api/superapp/data", (req, res) => {
  res.json({
    categories: db.categories,
    products: db.products,
    wallet: db.wallet,
    notifications: db.notifications,
    orders: db.orders,
    carBookings: db.carBookings,
    parcelBookings: db.parcelBookings,
    serviceBookings: db.serviceBookings
  });
});

// 1b. GET PRODUCTS BY CATEGORY (DYNAMIC DISPLAY LOGIC)
app.get("/api/superapp/category/:catId", (req, res) => {
  const { catId } = req.params;
  const categoryProducts = db.products[catId as keyof typeof db.products] || [];
  // Return with a tiny simulated delay for realistic API feel
  setTimeout(() => {
    res.json({
      category: catId,
      products: categoryProducts
    });
  }, 250);
});

// 2. GET WALLET STATUS
app.get("/api/superapp/wallet", (req, res) => {
  res.json(db.wallet);
});

// 3. POST DEPOSIT
app.post("/api/superapp/wallet/deposit", (req, res) => {
  const { amount, method } = req.body;
  const depositAmount = Number(amount);
  if (isNaN(depositAmount) || depositAmount <= 0) {
    return res.status(400).json({ error: "সঠিক জমার পরিমাণ প্রদান করুন।" });
  }

  db.wallet.balance += depositAmount;
  const newTx = {
    id: `tx_${Date.now()}`,
    type: "deposit",
    amount: depositAmount,
    date: new Date().toISOString(),
    label: `${method || 'বিকাশ'} মাধ্যমে রিচার্জ`
  };
  db.wallet.transactions.unshift(newTx);

  const notif = {
    id: `notif_${Date.now()}`,
    title: "রিচার্জ সফল হয়েছে! 🎉",
    body: `${method || 'বিকাশ'} এর মাধ্যমে আপনার ওয়ালেটে ৳${depositAmount} সফলভাবে যুক্ত হয়েছে। নতুন ব্যালেন্স: ৳${db.wallet.balance}`,
    time: "এইমাত্র",
    read: false
  };
  db.notifications.unshift(notif);

  res.json({ success: true, wallet: db.wallet, notification: notif });
});

// 4. POST ORDER (CART BUY)
app.post("/api/superapp/order", (req, res) => {
  const { items, totalAmount, paymentMethod } = req.body;
  if (!items || items.length === 0) {
    return res.status(400).json({ error: "কার্ট এ কোনো পণ্য নেই।" });
  }

  const finalCost = Number(totalAmount);

  if (paymentMethod === "wallet") {
    if (db.wallet.balance < finalCost) {
      return res.status(400).json({ error: "আপনার একতা ওয়ালেটে পর্যাপ্ত ব্যালেন্স নেই। অনুগ্রহ করে ওয়ালেট রিচার্জ করুন।" });
    }
    // Deduct
    db.wallet.balance -= finalCost;
    db.wallet.transactions.unshift({
      id: `tx_${Date.now()}`,
      type: "expense",
      amount: finalCost,
      date: new Date().toISOString(),
      label: "সুপার অ্যাপ পারচেজ"
    });
  }

  // Create Order
  const orderId = `EK-${Math.floor(100000 + Math.random() * 900000)}`;
  const newOrder = {
    id: orderId,
    items,
    totalAmount: finalCost,
    paymentMethod,
    date: new Date().toISOString(),
    status: "প্যাকিং চলছে", // Packing state
    eta: "২১ মিনিট"
  };
  db.orders.unshift(newOrder);

  // Notifications
  const notif = {
    id: `notif_${Date.now()}`,
    title: "অর্ডার কনফার্ম হয়েছে! 🛍️",
    body: `আপনার অর্ডার ${orderId} সফলভাবে গ্রহণ করা হয়েছে। ডেলিভারি আসছে ২১ মিনিটের মধ্যেই!`,
    time: "এইমাত্র",
    read: false
  };
  db.notifications.unshift(notif);

  // Simulate progress
  setTimeout(() => {
    newOrder.status = "ডেলিভারি রাইডার রওনা দিয়েছেন";
    db.notifications.unshift({
      id: `notif_prog_${Date.now()}`,
      title: "রাইডার আপনার বাড়ির উদ্দেশ্যে রওনা দিয়েছেন! 🏍️",
      body: `আপনার অর্ডার ${orderId} নিয়ে রাইডার রওনা দিয়েছেন। মাত্র ১০ মিনিট বাকি!`,
      time: "৯ মিনিট পর",
      read: false
    });

    // Simulate delivered automatically after another delay
    setTimeout(() => {
      if (newOrder.status !== "ডেলিভারি সম্পন্ন") {
        newOrder.status = "ডেলিভারি সম্পন্ন";
        db.notifications.unshift({
          id: `notif_del_${Date.now()}`,
          title: "অর্ডার ডেলিভারি সফল! 📦",
          body: `আপনার অর্ডার ${orderId} সফলভাবে ডেলিভারি করা হয়েছে। প্রোফাইল অপশনে গিয়ে খাবার বা সার্ভিসের চমৎকার রেটিং এবং ফিডব্যাক দিন!`,
          time: "এইমাত্র",
          read: false
        });
      }
    }, 25000); // 25 seconds after rider leaves (total 60 seconds)
  }, 35000);

  res.json({ success: true, order: newOrder, wallet: db.wallet });
});

// 4b. POST CONFIRM DELIVERED/COMPLETE ORDER (SIMULATION HELPER)
app.post("/api/superapp/order/deliver", (req, res) => {
  const { orderId } = req.body;
  const order = db.orders.find(o => o.id === orderId);
  if (!order) {
    return res.status(404).json({ error: "অর্ডারটি পাওয়া যায়নি।" });
  }
  
  order.status = "ডেলিভারি সম্পন্ন";
  
  db.notifications.unshift({
    id: `notif_del_manual_${Date.now()}`,
    title: "অর্ডার ডেলিভারি সফল! 📦",
    body: `আপনার অর্ডার ${orderId} সফলভাবে ডেলিভারি সম্পন্ন হয়েছে। প্রোফাইল অপশনে গিয়ে রেটিং ও মূল্যবান মতামত জানান।`,
    time: "এইমাত্র",
    read: false
  });
  
  res.json({ success: true, order });
});

// 4c. POST SUBMIT RATING & FEEDBACK
app.post("/api/superapp/order/rate", (req, res) => {
  const { orderId, rating, feedback } = req.body;
  const order = db.orders.find(o => o.id === orderId);
  if (!order) {
    return res.status(404).json({ error: "অর্ডারটি পাওয়া যায়নি।" });
  }
  
  order.rating = Number(rating);
  order.feedback = feedback || "";
  
  res.json({ success: true, order });
});

// 5. POST BOOK RENTAL CAR
app.post("/api/superapp/book-car", (req, res) => {
  const { carId, carName, hours, pickupAddress, destinationAddress, scheduleTime, cost } = req.body;
  if (!carId || !pickupAddress || !destinationAddress) {
    return res.status(400).json({ error: "দয়া করে গাড়ির ধরণ ও সম্পূর্ণ ঠিকানা দিন।" });
  }

  const finalCost = Number(cost);
  if (db.wallet.balance < finalCost) {
    return res.status(400).json({ error: "ওয়ালেটে টাকা কম আছে। বুকিং-এর খরচ ৳" + finalCost });
  }

  db.wallet.balance -= finalCost;
  db.wallet.transactions.unshift({
    id: `tx_${Date.now()}`,
    type: "expense",
    amount: finalCost,
    date: new Date().toISOString(),
    label: `${carName} গাড়ি বুকিং`
  });

  const bookingId = `CAR-${Math.floor(1000 + Math.random() * 9000)}`;
  const booking = {
    id: bookingId,
    carId,
    carName,
    hours,
    pickupAddress,
    destinationAddress,
    scheduleTime,
    cost: finalCost,
    status: "কনফার্মড (ড্রাইভার বরাদ্দ)",
    driverName: "আবু রায়হান",
    driverPhone: "+৮৮০১৭১২-৩৪৫৬৭৮",
    licensePlate: "ঢাকা মেট্রো-গ ১৪-৫৬৭৮",
    date: new Date().toISOString()
  };

  db.carBookings.unshift(booking);

  db.notifications.unshift({
    id: `notif_${Date.now()}`,
    title: "গাড়ি বুকিং সফল! 🚕",
    body: `আপনার ${carName} বুকিং সম্পূর্ণ হয়েছে। ড্রাইভার আবু রায়হান কিছুক্ষণের মধ্যেই লাইভ ঠিকানা ট্র্যাক করবেন।`,
    time: "এইমাত্র",
    read: false
  });

  res.json({ success: true, booking, wallet: db.wallet });
});

// 6. POST BOOK PARCEL
app.post("/api/superapp/book-parcel", (req, res) => {
  const { pickupName, pickupPhone, pickupAddress, dropName, dropPhone, dropAddress, weight, cost, itemType } = req.body;
  if (!pickupAddress || !dropAddress || !pickupPhone || !dropPhone) {
    return res.status(400).json({ error: "দয়া করে প্রেরক ও প্রাপকের ঠিকানা ও ফোন নাম্বার দিন।" });
  }

  const finalCost = Number(cost) || 60;
  if (db.wallet.balance < finalCost) {
    return res.status(400).json({ error: "ব্যালেন্স অপর্যাপ্ত। পার্সেল বুকিং ভাড়া ৳" + finalCost });
  }

  db.wallet.balance -= finalCost;
  db.wallet.transactions.unshift({
    id: `tx_${Date.now()}`,
    type: "expense",
    amount: finalCost,
    date: new Date().toISOString(),
    label: `পার্সেল ডেলিভারি ভাড়`
  });

  const parcelId = `PRC-${Math.floor(10000 + Math.random() * 90000)}`;
  const booking = {
    id: parcelId,
    pickupName,
    pickupAddress,
    dropName,
    dropAddress,
    weight,
    cost: finalCost,
    itemType,
    status: "রাইডার পাঠানো হচ্ছে",
    date: new Date().toISOString()
  };

  db.parcelBookings.unshift(booking);

  db.notifications.unshift({
    id: `notif_${Date.now()}`,
    title: "ডেলিভারি বুকিং সম্পন্ন! 📦",
    body: `আপনার পার্সেল অর্ডার ${parcelId} বুক হয়েছে। রাইডার ১৫ মিনিটে পিকআপ করতে আসছেন।`,
    time: "এইমাত্র",
    read: false
  });

  res.json({ success: true, booking, wallet: db.wallet });
});

// 7. POST BOOK HOME SERVICE
app.post("/api/superapp/book-service", (req, res) => {
  const { serviceId, serviceName, date, timeSlot, address, cost } = req.body;
  if (!serviceId || !address || !date) {
    return res.status(400).json({ error: "দয়া করে সম্পূর্ণ ঠিকানা এবং পছন্দসই সময় দিন।" });
  }

  const finalCost = Number(cost);
  if (db.wallet.balance < finalCost) {
    return res.status(400).json({ error: "পর্যাপ্ত ব্যালেন্স নেই। সার্ভিস চার্জ রিজার্ভেশন ৳" + finalCost });
  }

  db.wallet.balance -= finalCost;
  db.wallet.transactions.unshift({
    id: `tx_${Date.now()}`,
    type: "expense",
    amount: finalCost,
    date: new Date().toISOString(),
    label: `${serviceName} সার্ভিসিং বুকিং`
  });

  const serviceBookingId = `SRV-${Math.floor(100 + Math.random() * 900)}`;
  const booking = {
    id: serviceBookingId,
    serviceId,
    serviceName,
    date,
    timeSlot,
    address,
    cost: finalCost,
    status: "টেকনিশিয়ান নির্ধারিত",
    expertName: "মোঃ হাসিবুর রহমান",
    expertRating: 4.9,
    expertPhone: "+৮৮০১৭১২-৪৪৫৫৬৬"
  };

  db.serviceBookings.unshift(booking);

  db.notifications.unshift({
    id: `notif_${Date.now()}`,
    title: "ঘর-বাড়ি সার্ভিস বুকড! 🏠",
    body: `আপনার ${serviceName} বুকিং সফল। হাসিবুর রহমান নির্ধারিত সময় ${date} (${timeSlot}) এ রওনা দিবেন।`,
    time: "এইমাত্র",
    read: false
  });

  res.json({ success: true, booking, wallet: db.wallet });
});

// ======================== ADMIN, RIDER & SELLER API ENDPOINTS ========================

// A1. Admin & Rider: Update active order/booking status
app.post("/api/superapp/admin/order/update-status", (req, res) => {
  const { id, type, status, eta, driverName, driverPhone, expertName, expertPhone } = req.body;
  if (!id || !type || !status) {
    return res.status(400).json({ error: "আইডি, ক্যাটাগরি টাইপ এবং নতুন স্ট্যাটাস প্রয়োজন।" });
  }

  let updatedItem: any = null;

  if (type === "order") {
    const order = db.orders.find(o => o.id === id);
    if (order) {
      order.status = status;
      if (eta) order.eta = eta;
      updatedItem = order;
      
      // Send dynamic system announcement notification to consumer
      db.notifications.unshift({
        id: `notif_admin_${Date.now()}`,
        title: `অর্ডার আপডেট: ${id} 📦`,
        body: `আপনার অর্ডারের বর্তমান অবস্থা: "${status}"।${eta ? ' আনুমানিক সময়: ' + eta : ''}`,
        time: "এইমাত্র",
        read: false
      });
    }
  } else if (type === "car") {
    const booking = db.carBookings.find(b => b.id === id);
    if (booking) {
      booking.status = status;
      if (driverName) booking.driverName = driverName;
      if (driverPhone) booking.driverPhone = driverPhone;
      updatedItem = booking;

      db.notifications.unshift({
        id: `notif_admin_${Date.now()}`,
        title: `গাড়ি বুকিং আপডেট 🚕`,
        body: `বুকিং ${id} স্ট্যাটাস পরিবর্তন: "${status}"।${driverName ? ' চালক: ' + driverName : ''}`,
        time: "এইমাত্র",
        read: false
      });
    }
  } else if (type === "parcel") {
    const booking = db.parcelBookings.find(b => b.id === id);
    if (booking) {
      booking.status = status;
      updatedItem = booking;

      db.notifications.unshift({
        id: `notif_admin_${Date.now()}`,
        title: `পার্সেল বুকিং আপডেট 📦`,
        body: `পার্সেল আইডি ${id} এখন: ${status}`,
        time: "এইমাত্র",
        read: false
      });
    }
  } else if (type === "service") {
    const booking = db.serviceBookings.find(b => b.id === id);
    if (booking) {
      booking.status = status;
      if (expertName) booking.expertName = expertName;
      if (expertPhone) booking.expertPhone = expertPhone;
      updatedItem = booking;

      db.notifications.unshift({
        id: `notif_admin_${Date.now()}`,
        title: `হোম সার্ভিস আপডেট 🏠`,
        body: `সার্ভিস ${id} আপডেট: ${status}।${expertName ? ' বিশেষজ্ঞ কর্মী: ' + expertName : ''}`,
        time: "এইমাত্র",
        read: false
      });
    }
  }

  if (!updatedItem) {
    return res.status(404).json({ error: "আইটেমটি খুঁজে পাওয়া যায়নি।" });
  }

  res.json({ success: true, item: updatedItem });
});

// A2. Admin: Add new product to catalog
app.post("/api/superapp/admin/product/add", (req, res) => {
  const { category, name, price, unit, desc, img, stock, tag, time } = req.body;
  if (!category || !name || !price || !unit) {
    return res.status(400).json({ error: "ক্যাটাগরি, পণ্যের নাম, দাম এবং ইউনিট প্রদান করা আবশ্যক।" });
  }

  if (!db.products[category as keyof typeof db.products]) {
    (db.products as any)[category] = [];
  }

  const generatedId = `${category[0] || 'p'}_${Date.now()}`;
  const newProduct = {
    id: generatedId,
    name,
    price: Number(price),
    rating: 5.0,
    img: img || "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=300&q=80",
    unit,
    desc: desc || "একতা প্ল্যাটফর্ম অনুমোদিত মানসম্পন্ন সেবা/পণ্য।",
    stock: stock ? Number(stock) : 50,
    tag: tag || category.toUpperCase(),
    time: time || undefined
  };

  db.products[category as keyof typeof db.products].push(newProduct as any);

  // Send system notification
  db.notifications.unshift({
    id: `notif_new_prod_${Date.now()}`,
    title: `নতুন পণ্য যুক্ত হয়েছে! ✨`,
    body: `আমাদের '${db.categories.find(c => c.id === category)?.name || category}' বিভাগে নতুন পণ্য "${name}" যোগ করা হয়েছে। এক্ষুনি অর্ডার করুন!`,
    time: "এইমাত্র",
    read: false
  });

  res.json({ success: true, product: newProduct });
});

// A3. Admin: Delete product from catalog
app.post("/api/superapp/admin/product/delete", (req, res) => {
  const { category, productId } = req.body;
  if (!category || !productId) {
    return res.status(400).json({ error: "ক্যাটাগরি এবং প্রোডাক্ট আইডি প্রয়োজন।" });
  }

  const list = db.products[category as keyof typeof db.products];
  if (!list) {
    return res.status(404).json({ error: "ক্যাটাগরি পাওয়া যায়নি।" });
  }

  const originalLength = list.length;
  db.products[category as keyof typeof db.products] = list.filter((p: any) => p.id !== productId) as any;

  if (db.products[category as keyof typeof db.products].length === originalLength) {
    return res.status(404).json({ error: "প্রোডাক্টটি পাওয়া যায়নি।" });
  }

  res.json({ success: true });
});

// A4. Admin: Balance adjustment (Deposit bonus to consumer)
app.post("/api/superapp/admin/wallet/adjust", (req, res) => {
  const { amount, reason } = req.body;
  const adjAmt = Number(amount);
  if (isNaN(adjAmt) || adjAmt === 0) {
    return res.status(400).json({ error: "সঠিক ব্যালেন্স সংখ্যা প্রদান করুন।" });
  }

  db.wallet.balance += adjAmt;
  db.wallet.transactions.unshift({
    id: `tx_${Date.now()}`,
    type: adjAmt > 0 ? "deposit" : "expense",
    amount: Math.abs(adjAmt),
    date: new Date().toISOString(),
    label: reason || (adjAmt > 0 ? "এডমিন কর্তৃক বোনাস প্রদান" : "এডমিন কর্তৃক ওয়ালেট সমন্বয়")
  });

  db.notifications.unshift({
    id: `notif_adj_${Date.now()}`,
    title: adjAmt > 0 ? "ওয়ালেটে টাকা যোগ হয়েছে! 🎁" : "ওয়ালেট সমন্বয় করা হয়েছে 📉",
    body: adjAmt > 0 
      ? `প্ল্যাটফর্ম এডমিন আপনার ওয়ালেটে ৳${adjAmt} বোনাস পাঠিয়েছেন। নতুন ব্যালেন্স: ৳${db.wallet.balance}`
      : `প্ল্যাটফর্ম এডমিন আপনার ওয়ালেট থেকে ৳${Math.abs(adjAmt)} সমন্বয় করেছেন। বর্তমান ব্যালেন্স: ৳${db.wallet.balance}`,
    time: "এইমাত্র",
    read: false
  });

  res.json({ success: true, wallet: db.wallet });
});

// A5. Seller: Toggle Stock & Update active Product Price
app.post("/api/superapp/seller/product/update", (req, res) => {
  const { category, productId, price, stock } = req.body;
  if (!category || !productId) {
    return res.status(400).json({ error: "ক্যাটাগরি এবং প্রোডাক্ট আইডি প্রয়োজন।" });
  }

  const list = db.products[category as keyof typeof db.products];
  if (!list) {
    return res.status(404).json({ error: "ক্যাটাগরি পাওয়া যায়নি।" });
  }

  const product: any = list.find((p: any) => p.id === productId);
  if (!product) {
    return res.status(404).json({ error: "প্রোডাক্টটি পাওয়া যায়নি।" });
  }

  if (price !== undefined) {
    product.price = Number(price);
  }
  if (stock !== undefined) {
    product.stock = Number(stock);
  }

  res.json({ success: true, product });
});

// 8. POST EKOTA AI ASSISTANT / SEARCH ENGINE
app.post("/api/superapp/assistant", async (req, res) => {
  const { query, activeCategory } = req.body;
  if (!query || query.trim() === "") {
    return res.json({ response: "কোনো প্রশ্ন করা হয়নি। কি সন্ধান করছেন লিখুন..." });
  }

  // Generate localized response with context from our Database
  // Provide full inventory context to Gemini for accurate answers
  const productsSerialized = JSON.stringify(db.products);
  const categoriesSerialized = JSON.stringify(db.categories);
  const walletBalance = db.wallet.balance;

  const systemInstruction = `
    You are 'একতা এআই অ্যাসিস্ট্যান্ট' (Ekota AI Assistant), a loving, helpful, and polite smart assistant of the Multi-Service Super App 'একতা স্টোর' (Ekota Store) in Bangladesh.
    Your tone must be warm, enthusiastic, professional, and you must correspond exclusively in Bengali, using numbers logically in Bengali text.
    You know all products, foods, fashion wears, medicines, rental cars, and home services available in our database:
    Categorized Products: ${productsSerialized}
    Available Categories: ${categoriesSerialized}
    The current user wallet balance is ৳${walletBalance}.

    If the user asks to "search" or describes what they are looking for (e.g. "খাবার", "মিনিকেট চাল", "এসি মেরামত", "গাড়ি"), search inside the database and present matching items or categories using friendly Bengali layout.
    Encourage them to buy or book, and provide exact prices.
    If they ask general questions about delivery, wallet, parcel forms, or service costs:
    - Delivery: We deliver food and groceries in 21 minutes standard time!
    - Wallet: You can top-up the wallet using bKash (বিকাশ) and we deduct payments securely.
    - Promos: EKOTA20 yields 20% discount on first grocery order.

    Keep your replies beautifully formatted in markdown with bullet points, brief, and very polite. Wrap prices clearly in BDT symbol (৳). Do not write extremely long text. Keep it easy to skim on mobile screens.
  `;

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: query,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });
      const markdownText = response.text || "দুঃখিত, আমি এই মুহূর্তে উত্তর তৈরি করতে পারছি না। দয়া করে আবার চেষ্টা করুন।";
      return res.json({ response: markdownText });
    } catch (err) {
      console.error("Gemini API error inside assistant endpoint:", err);
      // Fallback local rules representation
    }
  }

  // Fallback Rule-based engine if Gemini key is missing
  let matchedItems: any[] = [];
  const lowercaseQuery = query.toLowerCase();

  // Simple local search
  Object.keys(db.products).forEach((cat) => {
    (db.products as any)[cat].forEach((p: any) => {
      if (p.name.toLowerCase().includes(lowercaseQuery) || p.desc.toLowerCase().includes(lowercaseQuery) || cat.includes(lowercaseQuery)) {
        matchedItems.push(p);
      }
    });
  });

  let textResponse = "";
  if (matchedItems.length > 0) {
    textResponse = `### 🔍 অনুসন্ধান ফলাফল:\n\nআমি 'একতা স্টোর' ডেটাবেজে আপনার অনুসন্ধানের ভিত্তিতে নিচের পণ্যগুলো খুঁজে পেয়েছি:\n\n` + 
      matchedItems.map(p => `• **${p.name}** - ৳${p.price} (${p.unit})\n  _${p.desc}_\n`).join("\n") + 
      `\n\nআপনি খুব সহজেই ক্যাটাগরি মেনু থেকে এগুলো কার্টে যুক্ত করে একতা ওয়ালেট বা ক্যাশ অন ডেলিভারিতে অর্ডার করতে পারেন!`;
  } else {
    // General responses
    if (lowercaseQuery.includes("অর্ডার") || lowercaseQuery.includes("ডেলিভারি") || lowercaseQuery.includes("সময়")) {
      textResponse = `🏍️ **স্মার্ট ডেলিভারি আপডেট:**\n\nএকতা স্টোর-এ যেকোনো গ্রোসারি বা রেডি ফুড অর্ডার করা মাত্র **২১ মিনিটে** আপনার বাসায় পৌঁছে যায়! আমরা শহরের সবচেয়ে দ্রুত ডেলিভারি নিশ্চিত করতে অবিরাম কাজ করছি।`;
    } else if (lowercaseQuery.includes("ওয়ালেট") || lowercaseQuery.includes("টাকা") || lowercaseQuery.includes("ব্যালেন্স") || lowercaseQuery.includes("বিকাশ")) {
      textResponse = `💳 **একতা ওয়ালেট ও বিকাশ রিচার্জ:**\n\nআপনার একতা ওয়ালেটে বর্তমান ব্যালেন্স রয়েছে **৳${walletBalance}**। যেকোনো সার্ভিস বুকিং, গাড়ি ক্যাব ভাড়া বা ফুড অর্ডারে ওয়ালেট থেকে সরাসরি পেমেন্ট করা যাবে। আপনি হোম স্ক্রিনের ওয়ালেট আইকন ট্যাপ করে বিকাশ বা নগদের মাধ্যমে যেকোনো সময় রিচার্জ করতে পারেন!`;
    } else if (lowercaseQuery.includes("কুপন") || lowercaseQuery.includes("অফার") || lowercaseQuery.includes("ডিসকাউন্ট") || lowercaseQuery.includes("promo")) {
      textResponse = `🎉 **আজকের স্পেশাল অফার:**\n\nআজকে গ্রোসারি কেনাকাটায় **২০% সরাসরি ডিসকাউন্টের** জন্য চেকআউটের সময় **EKOTA20** কোডটি ব্যবহার করুন!`;
    } else {
      textResponse = `👋 **নমস্কার/সালাম! আমি একতা স্মার্ট এআই অ্যাসিস্ট্যান্ট।**\n\nআমি আপনাকে গ্রোসারি, ফুড, ফ্যাশন, মেডিসিন, রেন্টাল কার, পার্সেল এবং বাসা-বাড়ির প্রয়োজনীয় সার্ভিস বুকিং করতে সাহায্য করতে পারি। \n\nআপনি কী খুঁজছেন বলুন, যেমন লিখুন: \n* "কাচ্চি বিরিয়ানি"\n* "মিনিকেট চাল"\n* "এসি মেরামত"\n* "বিকাশ রিচার্জ কীভাবে করব?"`;
    }
  }

  res.json({ response: textResponse });
});

// Setup Vite Dev Server / Serve build folder
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware integrated with Express.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Production state: Serving compiled files from static directory.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Ekota Super-App running on port ${PORT}`);
  });
}

startServer();
