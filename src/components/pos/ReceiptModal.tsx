import { Printer } from 'lucide-react';
import { Order } from '@/types/pos';

interface ReceiptModalProps {
  order: Order;
  onClose: () => void;
}

export function ReceiptModal({ order, onClose }: ReceiptModalProps) {
  const handlePrint = () => {
    window.print();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-background/90 backdrop-blur-xl z-[100] flex items-center justify-center p-4">
      <div className="print-receipt bg-card w-full max-w-sm rounded-3xl p-8 border-4 border-primary text-card-foreground shadow-2xl animate-zoom-in">
        {/* Header */}
        <div className="text-center mb-6 border-b-2 border-dashed border-border pb-6">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="text-3xl">👟</span>
            <h3 className="text-3xl font-black text-primary">LV ATFIH</h3>
          </div>
          <p className="text-xs text-muted-foreground">نظام نقاط البيع المتكامل</p>
        </div>

        {/* Order Info */}
        <div className="text-xs text-muted-foreground mb-4 space-y-1">
          <div className="flex justify-between">
            <span>رقم الفاتورة:</span>
            <span className="font-bold">#{order.id}</span>
          </div>
          <div className="flex justify-between">
            <span>التاريخ:</span>
            <span>{order.date}</span>
          </div>
          <div className="flex justify-between">
            <span>الكاشير:</span>
            <span>{order.cashier}</span>
          </div>
        </div>

        {/* Items */}
        <div className="border-t border-b border-dashed border-border py-4 my-4 space-y-2">
          {order.items.map((item, i) => (
            <div key={i} className="flex justify-between text-sm">
              <span className="flex-1">
                {item.name} × {item.qty}
              </span>
              <span className="font-bold text-primary">
                {(item.price * item.qty).toLocaleString()} ج.م
              </span>
            </div>
          ))}
        </div>

        {/* Totals */}
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-muted-foreground">
            <span>المجموع الفرعي</span>
            <span>{order.subtotal.toLocaleString()} ج.م</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>الضريبة (14%)</span>
            <span>{order.tax.toLocaleString()} ج.م</span>
          </div>
          <div className="flex justify-between text-2xl font-black pt-3 border-t border-border">
            <span>الإجمالي</span>
            <span className="text-primary">{order.total.toLocaleString()} ج.م</span>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 pt-4 border-t border-dashed border-border">
          <p className="text-xs text-muted-foreground">شكراً لزيارتكم 🙏</p>
          <p className="text-xs text-muted-foreground mt-1">نتمنى لكم يوماً سعيداً</p>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-6 print:hidden">
          <button
            onClick={handlePrint}
            className="flex-1 py-3 bg-primary text-primary-foreground rounded-xl font-bold flex items-center justify-center gap-2 hover:shadow-lg transition-all"
          >
            <Printer className="h-4 w-4" />
            طباعة
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-3 bg-card border border-border text-foreground rounded-xl font-bold hover:bg-background transition-all"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
}
