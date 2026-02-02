import { TrendingUp, Package, DollarSign, ShoppingCart } from 'lucide-react';
import { Order, Product } from '@/types/pos';

interface DashboardProps {
  products: Product[];
  dailySales: Order[];
}

export function Dashboard({ products, dailySales }: DashboardProps) {
  const totalRevenue = dailySales.reduce((sum, order) => sum + order.total, 0);
  const totalProfit = dailySales.reduce((sum, order) => {
    const orderProfit = order.items.reduce((pSum, item) => {
      return pSum + ((item.price - item.cost) * item.qty);
    }, 0);
    return sum + orderProfit;
  }, 0);
  const totalProducts = products.length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const lowStockProducts = products.filter(p => p.stock < 10);

  const stats = [
    {
      title: 'المبيعات اليوم',
      value: `${totalRevenue.toLocaleString()} ج.م`,
      icon: TrendingUp,
      color: 'text-green-500',
      bgColor: 'bg-green-500/15',
    },
    {
      title: 'صافي الأرباح',
      value: `${totalProfit.toLocaleString()} ج.م`,
      icon: DollarSign,
      color: 'text-primary',
      bgColor: 'bg-primary/15',
    },
    {
      title: 'عدد المنتجات',
      value: totalProducts.toString(),
      icon: Package,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/15',
    },
    {
      title: 'إجمالي المخزون',
      value: totalStock.toString(),
      icon: ShoppingCart,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/15',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-black text-foreground flex items-center gap-3">
        <span className="text-primary">📊</span>
        لوحة التحكم
      </h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-card border border-border rounded-2xl p-5 hover:-translate-y-1 transition-transform shadow-lg"
          >
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 ${stat.bgColor} ${stat.color} rounded-xl flex items-center justify-center`}>
                <stat.icon className="h-7 w-7" />
              </div>
              <div>
                <p className="text-2xl font-black text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Sales & Low Stock */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Sales */}
        <div className="bg-card border border-border rounded-2xl p-6">
          <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            آخر المبيعات
          </h2>
          
          {dailySales.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">لا توجد مبيعات اليوم بعد</p>
          ) : (
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {dailySales.slice(-5).reverse().map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-4 bg-background rounded-xl"
                >
                  <div>
                    <p className="text-xs text-muted-foreground">فاتورة #{order.id}</p>
                    <p className="font-bold text-foreground">{order.cashier}</p>
                    <p className="text-xs text-muted-foreground">{order.date}</p>
                  </div>
                  <div className="text-left">
                    <p className="text-lg font-black text-primary">
                      {order.total.toLocaleString()} ج.م
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {order.items.length} منتج
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Low Stock Alert */}
        <div className="bg-card border border-border rounded-2xl p-6">
          <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
            <Package className="h-5 w-5 text-yellow-500" />
            تنبيه المخزون المنخفض
          </h2>
          
          {lowStockProducts.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">جميع المنتجات في مستوى مخزون جيد 👍</p>
          ) : (
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {lowStockProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between p-4 bg-background rounded-xl border border-yellow-500/30"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{product.icon === 'Footprints' ? '👟' : '👞'}</span>
                    <div>
                      <p className="font-bold text-foreground">{product.name}</p>
                      <p className="text-xs text-muted-foreground">{product.sku}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                    product.stock === 0 
                      ? 'bg-red-500/20 text-red-500' 
                      : 'bg-yellow-500/20 text-yellow-500'
                  }`}>
                    {product.stock === 0 ? 'نفذ' : `${product.stock} قطعة`}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
