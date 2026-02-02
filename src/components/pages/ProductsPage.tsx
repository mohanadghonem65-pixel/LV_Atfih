import { useState, useRef } from 'react';
import { Search, Plus, Edit3, Trash2, ImageIcon, Package } from 'lucide-react';
import { Product, CATEGORIES } from '@/types/pos';

interface ProductsPageProps {
  products: Product[];
  onAddProduct: (product: Omit<Product, 'id'>) => void;
  onDeleteProduct: (id: number) => void;
  onEditProduct: (product: Product) => void;
}

export function ProductsPage({
  products,
  onAddProduct,
  onDeleteProduct,
  onEditProduct,
}: ProductsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState<Omit<Product, 'id'>>({
    name: '',
    price: 0,
    cost: 0,
    category: 'sports',
    image: null,
    stock: 0,
    sku: '',
    barcode: '',
    description: '',
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredProducts = products.filter((p) =>
    p.name.includes(searchQuery) || p.sku?.includes(searchQuery) || p.barcode?.includes(searchQuery)
  );

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProduct({ ...newProduct, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price) return;
    onAddProduct(newProduct);
    setNewProduct({
      name: '',
      price: 0,
      cost: 0,
      category: 'sports',
      image: null,
      stock: 0,
      sku: '',
      barcode: '',
      description: '',
    });
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-black text-foreground flex items-center gap-3">
          <Package className="text-primary" />
          إدارة المنتجات
        </h1>
        <div className="flex gap-3">
          <div className="relative">
            <input
              type="text"
              placeholder="بحث..."
              className="px-4 py-2 pl-10 bg-card border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:border-primary outline-none w-64"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-4 py-2 bg-primary text-primary-foreground font-bold rounded-xl flex items-center gap-2 hover:shadow-lg transition-all"
          >
            <Plus className="h-4 w-4" />
            إضافة منتج
          </button>
        </div>
      </div>

      {/* Add Product Form */}
      {showAddForm && (
        <div className="bg-card border-2 border-primary rounded-2xl p-6 animate-slide-up">
          <h2 className="text-lg font-bold text-foreground mb-4">إضافة منتج جديد</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div
              onClick={() => fileInputRef.current?.click()}
              className="aspect-square bg-background rounded-xl border-2 border-dashed border-primary/50 flex flex-col items-center justify-center cursor-pointer hover:border-primary transition-colors"
            >
              {newProduct.image ? (
                <img src={newProduct.image} alt="" className="w-full h-full object-cover rounded-xl" />
              ) : (
                <>
                  <ImageIcon className="h-8 w-8 text-primary mb-2" />
                  <span className="text-xs text-muted-foreground">اختر صورة</span>
                </>
              )}
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleImageUpload}
              />
            </div>
            <div className="space-y-3 md:col-span-3">
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="اسم المنتج"
                  className="px-4 py-3 bg-background border border-border rounded-xl text-foreground"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                />
                <select
                  className="px-4 py-3 bg-background border border-border rounded-xl text-foreground"
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value as Product['category'] })}
                >
                  {CATEGORIES.filter(c => c.id !== 'all').map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-4 gap-3">
                <input
                  type="number"
                  placeholder="سعر البيع"
                  className="px-4 py-3 bg-background border border-border rounded-xl text-foreground"
                  value={newProduct.price || ''}
                  onChange={(e) => setNewProduct({ ...newProduct, price: parseFloat(e.target.value) || 0 })}
                />
                <input
                  type="number"
                  placeholder="التكلفة"
                  className="px-4 py-3 bg-background border border-border rounded-xl text-foreground"
                  value={newProduct.cost || ''}
                  onChange={(e) => setNewProduct({ ...newProduct, cost: parseFloat(e.target.value) || 0 })}
                />
                <input
                  type="number"
                  placeholder="المخزون"
                  className="px-4 py-3 bg-background border border-border rounded-xl text-foreground"
                  value={newProduct.stock || ''}
                  onChange={(e) => setNewProduct({ ...newProduct, stock: parseInt(e.target.value) || 0 })}
                />
                <input
                  type="text"
                  placeholder="SKU"
                  className="px-4 py-3 bg-background border border-border rounded-xl text-foreground"
                  value={newProduct.sku || ''}
                  onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })}
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleAddProduct}
                  className="px-6 py-3 bg-primary text-primary-foreground font-bold rounded-xl"
                >
                  حفظ المنتج
                </button>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="px-6 py-3 bg-card border border-border text-foreground font-medium rounded-xl"
                >
                  إلغاء
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Products Table */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-background border-b border-border">
            <tr>
              <th className="text-right p-4 text-muted-foreground font-semibold">المنتج</th>
              <th className="text-center p-4 text-muted-foreground font-semibold">SKU</th>
              <th className="text-center p-4 text-muted-foreground font-semibold">التكلفة</th>
              <th className="text-center p-4 text-muted-foreground font-semibold">السعر</th>
              <th className="text-center p-4 text-muted-foreground font-semibold">المخزون</th>
              <th className="text-center p-4 text-muted-foreground font-semibold">إجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filteredProducts.map((product) => (
              <tr key={product.id} className="hover:bg-background/50 transition-colors">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-background rounded-lg flex items-center justify-center text-xl">
                      {product.image ? (
                        <img src={product.image} alt="" className="w-full h-full object-cover rounded-lg" />
                      ) : (
                        '👟'
                      )}
                    </div>
                    <div>
                      <p className="font-bold text-foreground">{product.name}</p>
                      <p className="text-xs text-muted-foreground">{product.category}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-center text-muted-foreground font-mono text-sm">{product.sku || '-'}</td>
                <td className="p-4 text-center text-muted-foreground">{product.cost.toLocaleString()} ج.م</td>
                <td className="p-4 text-center font-bold text-primary">{product.price.toLocaleString()} ج.م</td>
                <td className="p-4 text-center">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    product.stock === 0 
                      ? 'bg-destructive/20 text-destructive' 
                      : product.stock < 10 
                        ? 'bg-yellow-500/20 text-yellow-600' 
                        : 'bg-green-500/20 text-green-600'
                  }`}>
                    {product.stock}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => onEditProduct(product)}
                      className="w-9 h-9 bg-background hover:bg-primary/10 text-primary rounded-lg flex items-center justify-center transition-colors"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onDeleteProduct(product.id)}
                      className="w-9 h-9 bg-background hover:bg-destructive/10 text-destructive rounded-lg flex items-center justify-center transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredProducts.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            لا توجد منتجات
          </div>
        )}
      </div>
    </div>
  );
}
