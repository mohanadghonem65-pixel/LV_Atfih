import { useRef } from 'react';
import { X, Save, ImageIcon } from 'lucide-react';
import { Product, CATEGORIES } from '@/types/pos';

interface EditProductModalProps {
  product: Product;
  onUpdate: (product: Product) => void;
  onClose: () => void;
}

export function EditProductModal({ product, onUpdate, onClose }: EditProductModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdate({ ...product, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-xl z-[150] flex items-center justify-center p-4">
      <div className="bg-card w-full max-w-lg rounded-3xl p-6 border-2 border-primary text-card-foreground shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-black text-primary">تعديل المنتج</h3>
          <button 
            onClick={onClose} 
            className="p-2 bg-background hover:bg-muted text-muted-foreground rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex gap-4 items-start">
            <div
              onClick={() => fileInputRef.current?.click()}
              className="w-24 h-24 bg-background rounded-xl flex-shrink-0 cursor-pointer overflow-hidden border-2 border-dashed border-primary/50 hover:border-primary transition-colors"
            >
              {product.image ? (
                <img src={product.image} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-primary">
                  <ImageIcon size={24} />
                  <span className="text-xs mt-1">صورة</span>
                </div>
              )}
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleImageUpload}
              />
            </div>
            <div className="flex-1 space-y-3">
              <div>
                <label className="block text-xs text-muted-foreground mb-1">الاسم</label>
                <input
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground focus:border-primary outline-none"
                  value={product.name}
                  onChange={(e) => onUpdate({ ...product, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs text-muted-foreground mb-1">التصنيف</label>
                <select
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground focus:border-primary outline-none"
                  value={product.category}
                  onChange={(e) => onUpdate({ ...product, category: e.target.value as Product['category'] })}
                >
                  {CATEGORIES.filter(c => c.id !== 'all').map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs text-muted-foreground mb-1">سعر البيع</label>
              <input
                type="number"
                className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground focus:border-primary outline-none"
                value={product.price}
                onChange={(e) => onUpdate({ ...product, price: parseFloat(e.target.value) || 0 })}
              />
            </div>
            <div>
              <label className="block text-xs text-muted-foreground mb-1">التكلفة</label>
              <input
                type="number"
                className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground focus:border-primary outline-none"
                value={product.cost}
                onChange={(e) => onUpdate({ ...product, cost: parseFloat(e.target.value) || 0 })}
              />
            </div>
            <div>
              <label className="block text-xs text-muted-foreground mb-1">المخزون</label>
              <input
                type="number"
                className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground focus:border-primary outline-none"
                value={product.stock}
                onChange={(e) => onUpdate({ ...product, stock: parseInt(e.target.value) || 0 })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-muted-foreground mb-1">SKU</label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground focus:border-primary outline-none"
                value={product.sku || ''}
                onChange={(e) => onUpdate({ ...product, sku: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs text-muted-foreground mb-1">الباركود</label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground focus:border-primary outline-none"
                value={product.barcode || ''}
                onChange={(e) => onUpdate({ ...product, barcode: e.target.value })}
              />
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-4 bg-primary text-primary-foreground font-bold rounded-xl flex items-center justify-center gap-2 hover:shadow-lg transition-all"
          >
            <Save size={20} />
            حفظ التغييرات
          </button>
        </div>
      </div>
    </div>
  );
}
