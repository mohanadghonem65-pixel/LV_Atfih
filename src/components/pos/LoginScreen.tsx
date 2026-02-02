import { useState } from 'react';
import { User } from '@/types/pos';

interface LoginScreenProps {
  users: User[];
  onLogin: (user: User) => void;
}

export function LoginScreen({ users, onLogin }: LoginScreenProps) {
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const user = users.find(
      (u) => u.username === loginData.username && u.password === loginData.password
    );
    
    if (user) {
      // Store user without password
      const { password, ...userWithoutPassword } = user;
      localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
      onLogin(user);
    } else {
      setError('خطأ في اسم المستخدم أو كلمة المرور');
    }
  };

  const fillDemoCredentials = (username: string, password: string) => {
    setLoginData({ username, password });
    setError('');
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        background: `linear-gradient(rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.9)), url('https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      dir="rtl"
    >
      <div className="w-full max-w-md animate-zoom-in">
        <div className="bg-card/95 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl border border-primary/20">
          {/* Header */}
          <div className="bg-gradient-to-l from-background to-card px-8 py-6 text-center border-b-2 border-primary">
            <div className="flex items-center justify-center gap-4 mb-2">
              <span className="text-4xl">👟</span>
              <h1 className="text-3xl font-black bg-gradient-to-l from-primary to-orange-400 bg-clip-text text-transparent">
                LV ATFIH
              </h1>
            </div>
            <p className="text-muted-foreground text-sm">نظام نقاط البيع المتكامل</p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="p-8 space-y-5">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">اسم المستخدم</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="أدخل اسم المستخدم"
                  className="w-full px-4 py-3 pl-12 bg-background/50 border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  value={loginData.username}
                  onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                />
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">👤</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">كلمة المرور</label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="أدخل كلمة المرور"
                  className="w-full px-4 py-3 pl-12 bg-background/50 border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                />
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">🔒</span>
              </div>
            </div>

            {error && (
              <p className="text-destructive text-sm text-center bg-destructive/10 py-2 rounded-lg">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-l from-primary to-orange-500 text-primary-foreground font-bold rounded-xl hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 transition-all text-lg"
            >
              تسجيل الدخول
            </button>

            {/* Demo Accounts */}
            <div className="mt-6 p-4 bg-primary/10 rounded-xl border-r-4 border-primary">
              <p className="text-primary font-semibold mb-3 text-sm">حسابات تجريبية</p>
              <div className="space-y-2">
                <div 
                  className="flex justify-between items-center cursor-pointer hover:bg-primary/10 p-2 rounded-lg transition-colors"
                  onClick={() => fillDemoCredentials('admin', '123')}
                >
                  <span className="text-foreground font-medium">مدير النظام:</span>
                  <code className="text-muted-foreground text-sm font-mono hover:text-primary transition-colors">
                    admin / 123
                  </code>
                </div>
                <div 
                  className="flex justify-between items-center cursor-pointer hover:bg-primary/10 p-2 rounded-lg transition-colors"
                  onClick={() => fillDemoCredentials('user1', '123')}
                >
                  <span className="text-foreground font-medium">مستخدم عادي:</span>
                  <code className="text-muted-foreground text-sm font-mono hover:text-primary transition-colors">
                    user1 / 123
                  </code>
                </div>
              </div>
            </div>
          </form>

          {/* Footer */}
          <div className="px-8 pb-6 text-center">
            <p className="text-muted-foreground text-xs">
              نظام نقاط البيع LV ATFIH © 2024 | إصدار 2.0
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
