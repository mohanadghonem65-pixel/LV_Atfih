import { TrendingUp, DollarSign, BarChart3, Calendar } from 'lucide-react';
import { Order, Product } from '@/types/pos';

interface ReportsPageProps {
  products: Product[];
  dailySales: Order[];
}

export function ReportsPage({ products, dailySales }: ReportsPageProps) {
  const totalRevenue = dailySales.reduce((sum, order) => sum + order.total, 0);
  const totalProfit = dailySales.reduce((sum, order) => {
    return sum + order.items.reduce((pSum, item) => {
      return pSum + ((item.price - item.cost) * item.qty);
    }, 0);
  }, 0);
  const totalItems = dailySales.reduce((sum, order) => {
    return sum + order.items.reduce((iSum, item) => iSum + item.qty, 0);
  }, 0);
  const avgOrderValue = dailySales.length > 0 ? totalRevenue / dailySales.length : 0;

  // Top selling products
  const productSales: Record<number, { product: Product; qty: number; revenue: number }> = {};
  dailySales.forEach(order => {
    order.items.forEach(item => {
      if (!productSales[item.id]) {
        productSales[item.id] = { 
          product: products.find(p => p.id === item.id) || item, 
          qty: 0, 
          revenue: 0 
        };
      }
      productSales[item.id].qty += item.qty;
      productSales[item.id].revenue += item.price * item.qty;
    });
  });

  const topProducts = Object.values(productSales)
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-black text-foreground flex items-center gap-3">
        <BarChart3 className="text-primary" />
        التقارير والإحصائيات
      </h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-2xl p-5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-500/15 text-green-500 rounded-xl flex items-center justify-center">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-foreground">{totalRevenue.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">إجمالي المبيعات (ج.م)</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary/15 text-primary rounded-xl flex items-center justify-center">
              <DollarSign className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-foreground">{totalProfit.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">صافي الأرباح (ج.م)</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-500/15 text-blue-500 rounded-xl flex items-center justify-center">
              <Calendar className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-foreground">{dailySales.length}</p>
              <p className="text-sm text-muted-foreground">عدد الفواتير</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-500/15 text-purple-500 rounded-xl flex items-center justify-center">
              <BarChart3 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-foreground">{avgOrderValue.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">متوسط قيمة الفاتورة (ج.م)</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <div className="bg-card border border-border rounded-2xl p-6">
          <h2 className="text-lg font-bold text-foreground mb-4">المنتجات الأكثر مبيعاً</h2>
          {topProducts.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">لا توجد بيانات بعد</p>
          ) : (
            <div className="space-y-3">
              {topProducts.map((item, index) => (
                <div
                  key={item.product.id}
                  className="flex items-center gap-4 p-3 bg-background rounded-xl"
                >
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                    index === 0 ? 'bg-yellow-500/20 text-yellow-600' :
                    index === 1 ? 'bg-gray-400/20 text-gray-500' :
                    index === 2 ? 'bg-orange-600/20 text-orange-600' :
                    'bg-muted text-muted-foreground'
                  }`}>
                    {index + 1}
                  </span>
                  <div className="flex-1">
                    <p className="font-bold text-foreground">{item.product.name}</p>
                    <p className="text-xs text-muted-foreground">{item.qty} قطعة</p>
                  </div>
                  <p className="font-bold text-primary">{item.revenue.toLocaleString()} ج.م</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Orders */}
        <div className="bg-card border border-border rounded-2xl p-6">
          <h2 className="text-lg font-bold text-foreground mb-4">آخر الفواتير</h2>
          {dailySales.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">لا توجد فواتير بعد</p>
          ) : (
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {dailySales.slice().reverse().slice(0, 10).map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-3 bg-background rounded-xl"
                >
                  <div>
                    <p className="font-bold text-foreground">فاتورة #{order.id}</p>
                    <p className="text-xs text-muted-foreground">{order.date}</p>
                    <p className="text-xs text-muted-foreground">بواسطة: {order.cashier}</p>
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-primary">{order.total.toLocaleString()} ج.م</p>
                    <p className="text-xs text-muted-foreground">{order.items.length} منتج</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
