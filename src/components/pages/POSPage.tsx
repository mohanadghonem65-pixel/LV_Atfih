import { useState } from 'react';
import { Search, ShoppingCart, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { Product, CartItem, CATEGORIES } from '@/types/pos';

interface POSPageProps {
  products: Product[];
  cart: CartItem[];
  onAddToCart: (product: Product) => void;
  onUpdateQty: (id: number, delta: number) => void;
  onRemoveItem: (id: number) => void;
  onClearCart: () => void;
  onCheckout: () => void;
}

export function POSPage({
  products,
  cart,
  onAddToCart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onCheckout,
}: POSPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.includes(searchQuery);
    const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = subtotal * 0.14;
  const total = subtotal + tax;

  return (
    <div className="flex gap-6 h-[calc(100vh-140px)]">
      {/* Products Section */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Search & Filter */}
        <div className="flex flex-wrap gap-4 mb-4">
          <div className="relative flex-1 min-w-64">
            <input
              type="text"
              placeholder="ابحث عن منتج..."
              className="w-full px-4 py-3 pl-12 bg-card border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:border-primary outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
          </div>
        </div>

        {/* Categories */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2 scrollbar-hide">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2 rounded-xl font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card border border-border text-foreground hover:bg-primary/10 hover:text-primary'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => onAddToCart(product)}
                className={`bg-card border rounded-2xl overflow-hidden cursor-pointer transition-all hover:-translate-y-1 hover:shadow-lg ${
                  product.stock <= 0 
                    ? 'opacity-50 cursor-not-allowed border-border' 
                    : 'border-border hover:border-primary'
                }`}
              >
                <div className="aspect-square bg-background flex items-center justify-center text-4xl">
                  {product.image ? (
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  ) : (
                    product.icon === 'Footprints' ? '👟' : product.icon === 'ShoppingBag' ? '👞' : '🥿'
                  )}
                </div>
                <div className="p-3">
                  <h3 className="font-bold text-foreground text-sm truncate">{product.name}</h3>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-lg font-black text-primary">
                      {product.price.toLocaleString()} ج.م
                    </span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      product.stock === 0 
                        ? 'bg-destructive/20 text-destructive' 
                        : product.stock < 10 
                          ? 'bg-yellow-500/20 text-yellow-600' 
                          : 'bg-green-500/20 text-green-600'
                    }`}>
                      {product.stock === 0 ? 'نفذ' : `${product.stock} قطعة`}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cart Section */}
      <div className="w-96 bg-card border border-border rounded-2xl flex flex-col overflow-hidden">
        {/* Cart Header */}
        <div className="p-4 border-b border-border flex items-center justify-between">
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <ShoppingCart className="h-5 w-5 text-primary" />
            السلة
          </h2>
          <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold">
            {cart.length}
          </span>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground/30">
              <ShoppingBag className="h-20 w-20 mb-4" />
              <p className="font-bold">السلة فارغة</p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 bg-background p-3 rounded-xl border border-transparent hover:border-primary transition-colors"
              >
                <div className="w-12 h-12 bg-card rounded-lg flex items-center justify-center text-xl">
                  {item.image ? (
                    <img src={item.image} alt="" className="w-full h-full object-cover rounded-lg" />
                  ) : (
                    '👟'
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-foreground text-sm truncate">{item.name}</h4>
                  <p className="text-primary font-bold text-sm">{item.price.toLocaleString()} ج.م</p>
                </div>
                <div className="flex items-center gap-1 bg-card rounded-lg p-1">
                  <button
                    onClick={(e) => { e.stopPropagation(); onUpdateQty(item.id, -1); }}
                    className="w-7 h-7 rounded bg-background hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-8 text-center font-bold text-foreground">{item.qty}</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); onUpdateQty(item.id, 1); }}
                    className="w-7 h-7 rounded bg-background hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); onRemoveItem(item.id); }}
                  className="w-8 h-8 rounded-lg bg-destructive/10 hover:bg-destructive/20 text-destructive flex items-center justify-center transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Cart Summary */}
        <div className="p-4 border-t border-border bg-background/50">
          <div className="space-y-2 text-sm mb-4">
            <div className="flex justify-between text-muted-foreground">
              <span>المجموع الفرعي</span>
              <span className="font-semibold text-foreground">{subtotal.toLocaleString()} ج.م</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>الضريبة (14%)</span>
              <span className="font-semibold text-foreground">{tax.toLocaleString()} ج.م</span>
            </div>
            <div className="flex justify-between text-lg font-bold border-t border-border pt-2 mt-2">
              <span className="text-foreground">الإجمالي</span>
              <span className="text-primary">{total.toLocaleString()} ج.م</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onClearCart}
              disabled={cart.length === 0}
              className="flex-1 py-3 bg-card border border-border text-foreground font-semibold rounded-xl hover:bg-background disabled:opacity-30 transition-all"
            >
              إلغاء
            </button>
            <button
              onClick={onCheckout}
              disabled={cart.length === 0}
              className="flex-1 py-3 bg-gradient-to-l from-primary to-orange-500 text-primary-foreground font-bold rounded-xl hover:shadow-lg disabled:opacity-30 transition-all"
            >
              تأكيد الدفع
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
