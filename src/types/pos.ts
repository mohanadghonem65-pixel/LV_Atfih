export interface Product {
  id: number;
  name: string;
  price: number;
  cost: number;
  category: 'women' | 'men' | 'kids' | 'sports' | 'casual' | 'formal';
  icon?: string;
  image: string | null;
  description?: string;
  sku?: string;
  barcode?: string;
  stock: number;
  tags?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CartItem extends Product {
  qty: number;
}

export interface User {
  id: number;
  username: string;
  password: string;
  role: 'admin' | 'cashier';
  name: string;
  email?: string;
  phone?: string;
  createdAt?: string;
}

export interface Order {
  id: number;
  items: CartItem[];
  total: number;
  subtotal: number;
  tax: number;
  date: string;
  cashier: string;
  paymentMethod?: 'cash' | 'card';
}

export interface Category {
  id: string;
  name: string;
  icon?: string;
}

export interface StoreSettings {
  storeName: string;
  taxRate: number;
  currency: string;
  autoPrint: boolean;
  storeAddress: string;
  storePhone: string;
  storeEmail: string;
}

export const INITIAL_PRODUCTS: Product[] = [
  { 
    id: 1, 
    name: 'حذاء رياضي LV Runner', 
    price: 7225, 
    cost: 4250, 
    category: 'sports', 
    icon: 'Footprints', 
    image: null,
    description: 'حذاء رياضي عالي الجودة من سلسلة LV الرياضية',
    sku: 'LV-RUN-001',
    barcode: '123456789001',
    stock: 42,
    tags: ['جديد', 'الأكثر مبيعاً', 'رياضي']
  },
  { 
    id: 2, 
    name: 'حذاء رسمي LV Classic', 
    price: 10200, 
    cost: 5950, 
    category: 'formal', 
    icon: 'ShoppingBag', 
    image: null,
    description: 'حذاء رسمي كلاسيكي مناسب للمناسبات الرسمية',
    sku: 'LV-CLS-002',
    barcode: '123456789002',
    stock: 8,
    tags: ['الأكثر مبيعاً', 'رسمي']
  },
  { 
    id: 3, 
    name: 'صندل صيفي LV Sandal', 
    price: 5525, 
    cost: 2975, 
    category: 'casual', 
    icon: 'Tag', 
    image: null,
    description: 'صندل صيفي مريح وأنيق',
    sku: 'LV-SAN-003',
    barcode: '123456789003',
    stock: 67,
    tags: ['صيفي', 'مريح']
  },
  { 
    id: 4, 
    name: 'حذاء كاجوال LV Comfort', 
    price: 6375, 
    cost: 3400, 
    category: 'casual', 
    icon: 'Footprints', 
    image: null,
    description: 'حذاء كاجوال مريح للاستخدام اليومي',
    sku: 'LV-CMF-004',
    barcode: '123456789004',
    stock: 25,
    tags: ['جديد', 'مريح']
  },
  { 
    id: 5, 
    name: 'حذاء أطفال LV Kids', 
    price: 3825, 
    cost: 2125, 
    category: 'kids', 
    icon: 'Tag', 
    image: null,
    description: 'حذاء أطفال عالي الجودة',
    sku: 'LV-KID-005',
    barcode: '123456789005',
    stock: 15,
    tags: ['أطفال', 'ملون']
  },
  { 
    id: 6, 
    name: 'حذاء نسائي LV Elegance', 
    price: 8500, 
    cost: 4675, 
    category: 'women', 
    icon: 'ShoppingBag', 
    image: null,
    description: 'حذاء نسائي أنيق للمناسبات',
    sku: 'LV-ELE-006',
    barcode: '123456789006',
    stock: 30,
    tags: ['نسائي', 'أنيق', 'جديد']
  },
  { 
    id: 7, 
    name: 'حذاء رجالي LV Premium', 
    price: 9350, 
    cost: 5500, 
    category: 'men', 
    icon: 'ShoppingBag', 
    image: null,
    description: 'حذاء رجالي فاخر',
    sku: 'LV-PRM-007',
    barcode: '123456789007',
    stock: 18,
    tags: ['رجالي', 'فاخر']
  },
];

export const INITIAL_USERS: User[] = [
  { 
    id: 1, 
    username: 'admin', 
    password: '123', 
    role: 'admin', 
    name: 'مدير النظام',
    email: 'admin@lv-atfih.com',
    phone: '01012345678'
  },
  { 
    id: 2, 
    username: 'user1', 
    password: '123', 
    role: 'cashier', 
    name: 'موظف المبيعات',
    email: 'sales@lv-atfih.com',
    phone: '01087654321'
  },
];

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'الكل' },
  { id: 'sports', name: 'رياضية' },
  { id: 'formal', name: 'رسمية' },
  { id: 'casual', name: 'كاجوال' },
  { id: 'women', name: 'نسائية' },
  { id: 'men', name: 'رجالية' },
  { id: 'kids', name: 'أطفال' },
];

export const DEFAULT_SETTINGS: StoreSettings = {
  storeName: 'LV ATFIH - مصر',
  taxRate: 14,
  currency: 'ج.م',
  autoPrint: true,
  storeAddress: 'القاهرة، مصر',
  storePhone: '0100-123-4567',
  storeEmail: 'egypt@lv-atfih.com'
};
