import { useState } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { TopNav } from '@/components/layout/TopNav';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { LoginScreen } from '@/components/pos/LoginScreen';
import { Dashboard } from '@/components/pages/Dashboard';
import { POSPage } from '@/components/pages/POSPage';
import { ProductsPage } from '@/components/pages/ProductsPage';
import { ReportsPage } from '@/components/pages/ReportsPage';
import { UsersPage } from '@/components/pages/UsersPage';
import { SettingsPage } from '@/components/pages/SettingsPage';
import { ReceiptModal } from '@/components/pos/ReceiptModal';
import { EditProductModal } from '@/components/pos/EditProductModal';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import {
  Product,
  CartItem,
  User,
  Order,
  INITIAL_PRODUCTS,
  INITIAL_USERS,
} from '@/types/pos';

const Index = () => {
  // Persistent state with localStorage
  const [products, setProducts] = useLocalStorage<Product[]>('lv_products', INITIAL_PRODUCTS);
  const [users, setUsers] = useLocalStorage<User[]>('lv_users', INITIAL_USERS);
  const [dailySales, setDailySales] = useLocalStorage<Order[]>('lv_daily_sales', []);
  const [orderId, setOrderId] = useLocalStorage<number>('lv_order_id', 1001);

  // Session state
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [showReceipt, setShowReceipt] = useState(false);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Handlers
  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    setCart([]);
    setCurrentPage('dashboard');
  };

  const addToCart = (product: Product) => {
    if (product.stock <= 0) return;
    
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        if (existing.qty >= product.stock) return prev;
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const product = products.find(p => p.id === id);
          const maxQty = product?.stock || 999;
          const newQty = Math.max(1, Math.min(maxQty, item.qty + delta));
          return { ...item, qty: newQty };
        }
        return item;
      })
    );
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const handleCheckout = () => {
    if (cart.length === 0 || !currentUser) return;
    
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const tax = subtotal * 0.14;
    const newOrder: Order = {
      id: orderId,
      items: [...cart],
      subtotal,
      tax,
      total: subtotal + tax,
      date: new Date().toLocaleString('ar-EG'),
      cashier: currentUser.name,
    };
    
    // Update stock
    setProducts(products.map(p => {
      const cartItem = cart.find(c => c.id === p.id);
      if (cartItem) {
        return { ...p, stock: p.stock - cartItem.qty };
      }
      return p;
    }));
    
    setDailySales([...dailySales, newOrder]);
    setLastOrder(newOrder);
    setOrderId(orderId + 1);
    setShowReceipt(true);
    setCart([]);
  };

  // Product management
  const handleAddProduct = (product: Omit<Product, 'id'>) => {
    setProducts([...products, { ...product, id: Date.now() }]);
  };

  const handleDeleteProduct = (id: number) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const handleUpdateProduct = (product: Product) => {
    setProducts(products.map((p) => (p.id === product.id ? product : p)));
    setEditingProduct(product);
  };

  const handleSaveProduct = () => {
    if (editingProduct) {
      setProducts(products.map((p) => (p.id === editingProduct.id ? editingProduct : p)));
      setEditingProduct(null);
    }
  };

  // User management
  const handleAddUser = (user: Omit<User, 'id'>) => {
    setUsers([...users, { ...user, id: Date.now() }]);
  };

  const handleDeleteUser = (id: number) => {
    if (currentUser && id === currentUser.id) return;
    setUsers(users.filter((u) => u.id !== id));
  };

  // Login screen
  if (!currentUser) {
    return <LoginScreen users={users} onLogin={handleLogin} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard products={products} dailySales={dailySales} />;
      case 'pos':
        return (
          <POSPage
            products={products}
            cart={cart}
            onAddToCart={addToCart}
            onUpdateQty={updateQty}
            onRemoveItem={removeFromCart}
            onClearCart={clearCart}
            onCheckout={handleCheckout}
          />
        );
      case 'products':
        return (
          <ProductsPage
            products={products}
            onAddProduct={handleAddProduct}
            onDeleteProduct={handleDeleteProduct}
            onEditProduct={setEditingProduct}
          />
        );
      case 'reports':
        return <ReportsPage products={products} dailySales={dailySales} />;
      case 'users':
        return (
          <UsersPage
            users={users}
            currentUser={currentUser}
            onAddUser={handleAddUser}
            onDeleteUser={handleDeleteUser}
          />
        );
      case 'settings':
        return <SettingsPage />;
      default:
        return <Dashboard products={products} dailySales={dailySales} />;
    }
  };

  return (
    <SidebarProvider defaultOpen>
      <div className="min-h-screen flex w-full bg-background" dir="rtl">
        <AppSidebar 
          currentPage={currentPage} 
          onPageChange={setCurrentPage}
          isAdmin={currentUser.role === 'admin'}
        />
        
        <div className="flex-1 flex flex-col">
          <TopNav currentUser={currentUser} onLogout={handleLogout} />
          
          <main className="flex-1 p-6 overflow-auto">
            {renderPage()}
          </main>
        </div>

        {/* Modals */}
        {editingProduct && (
          <EditProductModal
            product={editingProduct}
            onUpdate={handleUpdateProduct}
            onClose={handleSaveProduct}
          />
        )}

        {showReceipt && lastOrder && (
          <ReceiptModal order={lastOrder} onClose={() => setShowReceipt(false)} />
        )}
      </div>
    </SidebarProvider>
  );
};

export default Index;
