import { ShoppingCart, ShoppingBag, Tag, Plus, Minus, Trash2, Sparkles, Loader2 } from 'lucide-react';
import { CartItem } from '@/types/pos';

interface CartProps {
  cart: CartItem[];
  onUpdateQty: (id: number, delta: number) => void;
  onRemoveItem: (id: number) => void;
  onCheckout: () => void;
  aiLoading: boolean;
  aiSuggestion: string | null;
  onGetAiSuggestion: () => void;
}

export function Cart({
  cart,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  aiLoading,
  aiSuggestion,
  onGetAiSuggestion,
}: CartProps) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="w-[420px] bg-background flex flex-col border-r-4 border-primary shadow-2xl relative">
      {/* Header */}
      <div className="p-8 border-b-2 border-border flex justify-between items-center text-secondary">
        <h2 className="text-3xl font-black flex items-center gap-3 uppercase italic">
          السلة <ShoppingCart size={28} className="text-primary" />
        </h2>
        <span className="bg-secondary text-secondary-foreground px-5 py-1 rounded-full text-sm font-black italic">
          {cart.length}
        </span>
      </div>

      {/* AI Suggestion Button */}
      {cart.length > 0 && (
        <div className="px-4 py-2 border-b border-border">
          <button
            onClick={onGetAiSuggestion}
            disabled={aiLoading}
            className="btn-ai w-full py-3 flex items-center justify-center gap-2 text-sm disabled:opacity-30"
          >
            {aiLoading ? (
              <Loader2 className="animate-spin" size={16} />
            ) : (
              <Sparkles size={16} />
            )}
            اقتراح قطعة إضافية ✨
          </button>
          {aiSuggestion && (
            <div className="ai-suggestion-box mt-3 animate-slide-up">
              <span className="font-black block mb-1 text-ai-foreground">نصيحة الكاشير:</span>
              {aiSuggestion}
            </div>
          )}
        </div>
      )}

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background/40">
        {cart.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-secondary/5">
            <ShoppingBag size={120} strokeWidth={3} />
            <p className="font-black text-lg uppercase mt-4 tracking-[0.2em]">Cart Empty</p>
          </div>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="cart-item text-card-foreground">
              <div className="w-12 h-12 rounded-xl bg-background overflow-hidden flex-shrink-0">
                {item.image ? (
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                ) : (
                  <Tag className="text-primary p-3" size={40} />
                )}
              </div>
              <div className="flex-1">
                <h4 className="font-black text-md truncate w-32">{item.name}</h4>
                <p className="text-primary font-black text-sm">{item.price} ج.م</p>
              </div>
              <div className="qty-control">
                <button
                  onClick={() => onUpdateQty(item.id, -1)}
                  className="p-2 text-secondary"
                >
                  <Minus size={16} />
                </button>
                <span className="font-black w-8 text-center text-primary text-lg">
                  {item.qty}
                </span>
                <button
                  onClick={() => onUpdateQty(item.id, 1)}
                  className="p-2 text-secondary"
                >
                  <Plus size={16} />
                </button>
              </div>
              <button
                onClick={() => onRemoveItem(item.id)}
                className="text-muted-foreground hover:text-destructive"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Checkout Section */}
      <div className="p-10 bg-card rounded-t-6xl text-card-foreground shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
        <div className="flex justify-between items-baseline mb-8">
          <span className="text-muted-foreground font-black uppercase text-xs italic tracking-widest">
            Total Amount
          </span>
          <div className="text-right">
            <span className="text-5xl font-black text-primary tracking-tighter">
              {total.toFixed(2)}
            </span>
            <span className="text-sm font-black ml-2 uppercase opacity-40">EGP</span>
          </div>
        </div>
        <button
          onClick={onCheckout}
          disabled={cart.length === 0}
          className="btn-primary w-full py-6 text-2xl shadow-xl border-4 disabled:opacity-5"
        >
          تأكيد العملية
        </button>
      </div>
    </div>
  );
}
