export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  img: string;
  unit: string;
  tag: string;
  stock?: number;
  time?: string;
  desc: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: string;
  desc: string;
}

export interface Wallet {
  balance: number;
  transactions: Transaction[];
}

export interface Transaction {
  id: string;
  type: "deposit" | "expense";
  amount: number;
  date: string;
  label: string;
}

export interface SystemNotification {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  paymentMethod: string;
  date: string;
  status: string;
  eta: string;
  rating?: number;
  feedback?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CarBooking {
  id: string;
  carId: string;
  carName: string;
  hours: number;
  pickupAddress: string;
  destinationAddress: string;
  scheduleTime: string;
  cost: number;
  status: string;
  driverName?: string;
  driverPhone?: string;
  licensePlate?: string;
  date: string;
}

export interface ParcelBooking {
  id: string;
  pickupName: string;
  pickupAddress: string;
  dropName: string;
  dropAddress: string;
  weight: string;
  cost: number;
  itemType: string;
  status: string;
  date: string;
}

export interface ServiceBooking {
  id: string;
  serviceId: string;
  serviceName: string;
  date: string;
  timeSlot: string;
  address: string;
  cost: number;
  status: string;
  expertName?: string;
  expertPhone?: string;
  expertRating?: number;
}
