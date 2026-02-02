import { useRef, useState } from 'react';
import {
  PlusCircle,
  UserPlus,
  TrendingUp,
  DollarSign,
  Edit3,
  Trash2,
  ImageIcon,
  Sparkles,
  Loader2,
  BrainCircuit,
} from 'lucide-react';
import { Product, User, Order } from '@/types/pos';

interface AdminPanelProps {
  products: Product[];
  users: User[];
  currentUser: User;
  dailySales: Order[];
  aiLoading: boolean;
  aiInventoryAnalysis: string | null;
  onAddProduct: (product: Omit<Product, 'id'>) => void;
  onDeleteProduct: (id: number) => void;
  onEditProduct: (product: Product) => void;
  onAddUser: (user: Omit<User, 'id'>) => void;
  onDeleteUser: (id: number) => void;
  onAnalyzeInventory: () => void;
}

type AdminTab = 'inventory' | 'users' | 'reports';

export function AdminPanel({
  products,
  users,
  currentUser,
  dailySales,
  aiLoading,
  aiInventoryAnalysis,
  onAddProduct,
  onDeleteProduct,
  onEditProduct,
  onAddUser,
  onDeleteUser,
  onAnalyzeInventory,
}: AdminPanelProps) {
  const [adminTab, setAdminTab] = useState<AdminTab>('inventory');
  const [newProduct, setNewProduct] = useState<Omit<Product, 'id'>>({
    name: '',
    price: 0,
    cost: 0,
    category: 'men',
    image: null,
    stock: 0,
  });
  const [newUser, setNewUser] = useState<Omit<User, 'id'>>({
    username: '',
    password: '',
    role: 'cashier',
    name: '',
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const totalDailyRevenue = dailySales.reduce((sum, order) => sum + order.total, 0);
  const totalDailyProfit = dailySales.reduce((sum, order) => {
    const orderProfit = order.items.reduce((pSum, item) => {
      const product = products.find((p) => p.id === item.id) || item;
      return pSum + (item.price - (product.cost || 0)) * item.qty;
    }, 0);
    return sum + orderProfit;
  }, 0);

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
    if (!newProduct.name || !newProduct.price || !newProduct.cost) return;
    onAddProduct(newProduct);
    setNewProduct({ name: '', price: 0, cost: 0, category: 'men', image: null, stock: 0 });
  };

  const handleAddUser = () => {
    if (!newUser.username || !newUser.password || !newUser.name) return;
    onAddUser(newUser);
    setNewUser({ username: '', password: '', role: 'cashier', name: '' });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20 animate-fade-in">
      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setAdminTab('inventory')}
          className={`tab-button ${adminTab === 'inventory' ? 'tab-active' : 'tab-inactive'}`}
        >
          المخزن
        </button>
        <button
          onClick={() => setAdminTab('users')}
          className={`tab-button ${adminTab === 'users' ? 'tab-active' : 'tab-inactive'}`}
        >
          المستخدمين
        </button>
        <button
          onClick={() => setAdminTab('reports')}
          className={`tab-button ${adminTab === 'reports' ? 'tab-active' : 'tab-inactive'}`}
        >
          التقارير
        </button>
        <button
          onClick={onAnalyzeInventory}
          disabled={aiLoading}
          className="btn-ai mr-auto px-6 py-3 flex items-center gap-2 disabled:opacity-50"
        >
          {aiLoading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
          تحليل ذكي ✨
        </button>
      </div>

      {/* AI Analysis */}
      {aiInventoryAnalysis && (
        <div className="ai-analysis-box mb-6 animate-slide-up">
          <div className="flex items-center gap-3 mb-3 text-ai-foreground font-black italic">
            <BrainCircuit size={24} />
            نصائح الذكاء الاصطناعي للمخزن
          </div>
          <div className="whitespace-pre-wrap leading-relaxed font-bold">
            {aiInventoryAnalysis}
          </div>
        </div>
      )}

      {/* Inventory Tab */}
      {adminTab === 'inventory' && (
        <div className="space-y-6">
          <div className="card-admin">
            <h2 className="text-lg font-black mb-4 flex items-center gap-2 text-card-foreground uppercase italic">
              <PlusCircle size={20} className="text-primary" /> إضافة موديل جديد
            </h2>
            <div className="flex flex-col md:flex-row gap-4">
              <div
                onClick={() => fileInputRef.current?.click()}
                className="w-full md:w-32 h-32 bg-background rounded-2xl flex flex-col items-center justify-center cursor-pointer border-2 border-dashed border-primary overflow-hidden"
              >
                {newProduct.image ? (
                  <img src={newProduct.image} className="w-full h-full object-cover" />
                ) : (
                  <>
                    <ImageIcon size={24} className="text-primary" />
                    <span className="text-[10px] font-bold mt-1 text-primary">صورة</span>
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
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                <input
                  type="text"
                  placeholder="الاسم"
                  className="input-dark"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                />
                <input
                  type="number"
                  placeholder="سعر البيع"
                  className="input-dark"
                  value={newProduct.price || ''}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, price: parseFloat(e.target.value) || 0 })
                  }
                />
                <input
                  type="number"
                  placeholder="التكلفة"
                  className="input-dark"
                  value={newProduct.cost || ''}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, cost: parseFloat(e.target.value) || 0 })
                  }
                />
                <select
                  className="input-dark appearance-none"
                  value={newProduct.category}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      category: e.target.value as 'men' | 'women' | 'kids',
                    })
                  }
                >
                  <option value="men">رجالي</option>
                  <option value="women">حريمي</option>
                  <option value="kids">أطفال</option>
                </select>
              </div>
              <button onClick={handleAddProduct} className="btn-primary px-8 border-2">
                إضافة
              </button>
            </div>
          </div>

          <div className="bg-card rounded-3xl overflow-hidden shadow-2xl border-4 border-primary">
            <table className="w-full text-right">
              <thead className="table-header">
                <tr>
                  <th className="p-4">الموديل</th>
                  <th className="p-4 text-center">التكلفة</th>
                  <th className="p-4 text-center">البيع</th>
                  <th className="p-4 text-center">إجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {products.map((p) => (
                  <tr key={p.id} className="table-row">
                    <td className="p-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-background overflow-hidden">
                        {p.image ? (
                          <img src={p.image} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-primary">
                            <ImageIcon size={16} />
                          </div>
                        )}
                      </div>
                      <span className="font-black text-card-foreground">{p.name}</span>
                    </td>
                    <td className="p-4 text-center font-bold text-muted-foreground">{p.cost}</td>
                    <td className="p-4 text-center font-black text-primary">{p.price}</td>
                    <td className="p-4 text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => onEditProduct(p)}
                          className="p-2 bg-background text-primary rounded-lg"
                        >
                          <Edit3 size={18} />
                        </button>
                        <button
                          onClick={() => onDeleteProduct(p.id)}
                          className="p-2 bg-muted text-destructive rounded-lg"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {adminTab === 'users' && (
        <div className="space-y-6">
          <div className="card-admin text-card-foreground">
            <h2 className="text-lg font-black mb-4 flex items-center gap-2 uppercase italic">
              <UserPlus size={20} className="text-primary" /> إضافة مستخدم جديد
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              <input
                type="text"
                placeholder="الاسم الكامل"
                className="input-dark"
                value={newUser.name}
                onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
              />
              <input
                type="text"
                placeholder="اسم المستخدم"
                className="input-dark"
                value={newUser.username}
                onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
              />
              <input
                type="password"
                placeholder="كلمة المرور"
                className="input-dark"
                value={newUser.password}
                onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
              />
              <select
                className="input-dark"
                value={newUser.role}
                onChange={(e) =>
                  setNewUser({ ...newUser, role: e.target.value as 'admin' | 'cashier' })
                }
              >
                <option value="cashier">كاشير</option>
                <option value="admin">مدير</option>
              </select>
              <button onClick={handleAddUser} className="btn-primary border-2">
                حفظ
              </button>
            </div>
          </div>

          <div className="bg-card rounded-3xl overflow-hidden shadow-2xl border-4 border-primary text-card-foreground">
            <table className="w-full text-right">
              <thead className="table-header">
                <tr>
                  <th className="p-4">الاسم</th>
                  <th className="p-4">اسم المستخدم</th>
                  <th className="p-4">الصلاحية</th>
                  <th className="p-4 text-center">إجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {users.map((u) => (
                  <tr key={u.id} className="table-row">
                    <td className="p-4 font-black">{u.name}</td>
                    <td className="p-4 font-bold text-muted-foreground">{u.username}</td>
                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                          u.role === 'admin'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-background text-primary'
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <button
                        onClick={() => onDeleteUser(u.id)}
                        disabled={u.id === currentUser.id}
                        className="text-destructive disabled:opacity-20"
                      >
                        <Trash2 size={20} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Reports Tab */}
      {adminTab === 'reports' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-card p-6 rounded-5xl text-card-foreground shadow-xl flex justify-between">
              <div>
                <p className="text-muted-foreground font-black mb-1 text-xs">إجمالي المبيعات اليوم</p>
                <h3 className="text-4xl font-black text-primary">{totalDailyRevenue.toFixed(2)}</h3>
              </div>
              <TrendingUp size={30} className="text-primary" />
            </div>
            <div className="bg-primary p-6 rounded-5xl text-primary-foreground shadow-xl flex justify-between">
              <div>
                <p className="text-primary-foreground/60 font-black mb-1 text-xs">صافي الأرباح اليوم</p>
                <h3 className="text-4xl font-black">{totalDailyProfit.toFixed(2)}</h3>
              </div>
              <DollarSign size={30} />
            </div>
          </div>

          <div className="bg-card rounded-3xl p-6 text-card-foreground border-4 border-primary">
            <h3 className="font-black mb-4">سجل مبيعات اليوم</h3>
            <div className="space-y-2">
              {dailySales.map((order) => (
                <div
                  key={order.id}
                  className="flex justify-between items-center p-4 bg-muted rounded-2xl"
                >
                  <div className="flex gap-4">
                    <div>
                      <p className="text-[10px] font-bold text-muted-foreground">
                        فاتورة #{order.id}
                      </p>
                      <p className="font-black">بواسطة: {order.cashier}</p>
                    </div>
                  </div>
                  <div className="text-left font-black text-primary">
                    {order.total.toFixed(2)} ج.م
                  </div>
                </div>
              ))}
              {dailySales.length === 0 && (
                <p className="text-center text-muted-foreground py-8">لا توجد مبيعات اليوم</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
