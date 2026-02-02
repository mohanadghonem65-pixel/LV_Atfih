import { useState } from 'react';
import { Users, UserPlus, Trash2, Shield } from 'lucide-react';
import { User } from '@/types/pos';

interface UsersPageProps {
  users: User[];
  currentUser: User;
  onAddUser: (user: Omit<User, 'id'>) => void;
  onDeleteUser: (id: number) => void;
}

export function UsersPage({ users, currentUser, onAddUser, onDeleteUser }: UsersPageProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newUser, setNewUser] = useState<Omit<User, 'id'>>({
    username: '',
    password: '',
    name: '',
    role: 'cashier',
    email: '',
    phone: '',
  });

  const handleAddUser = () => {
    if (!newUser.username || !newUser.password || !newUser.name) return;
    onAddUser(newUser);
    setNewUser({ username: '', password: '', name: '', role: 'cashier', email: '', phone: '' });
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-black text-foreground flex items-center gap-3">
          <Users className="text-primary" />
          إدارة المستخدمين
        </h1>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 py-2 bg-primary text-primary-foreground font-bold rounded-xl flex items-center gap-2 hover:shadow-lg transition-all"
        >
          <UserPlus className="h-4 w-4" />
          إضافة مستخدم
        </button>
      </div>

      {/* Add User Form */}
      {showAddForm && (
        <div className="bg-card border-2 border-primary rounded-2xl p-6 animate-slide-up">
          <h2 className="text-lg font-bold text-foreground mb-4">إضافة مستخدم جديد</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="الاسم الكامل"
              className="px-4 py-3 bg-background border border-border rounded-xl text-foreground"
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            />
            <input
              type="text"
              placeholder="اسم المستخدم"
              className="px-4 py-3 bg-background border border-border rounded-xl text-foreground"
              value={newUser.username}
              onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
            />
            <input
              type="password"
              placeholder="كلمة المرور"
              className="px-4 py-3 bg-background border border-border rounded-xl text-foreground"
              value={newUser.password}
              onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
            />
            <input
              type="email"
              placeholder="البريد الإلكتروني"
              className="px-4 py-3 bg-background border border-border rounded-xl text-foreground"
              value={newUser.email || ''}
              onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            />
            <input
              type="tel"
              placeholder="رقم الهاتف"
              className="px-4 py-3 bg-background border border-border rounded-xl text-foreground"
              value={newUser.phone || ''}
              onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
            />
            <select
              className="px-4 py-3 bg-background border border-border rounded-xl text-foreground"
              value={newUser.role}
              onChange={(e) => setNewUser({ ...newUser, role: e.target.value as 'admin' | 'cashier' })}
            >
              <option value="cashier">كاشير</option>
              <option value="admin">مدير</option>
            </select>
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={handleAddUser}
              className="px-6 py-3 bg-primary text-primary-foreground font-bold rounded-xl"
            >
              حفظ المستخدم
            </button>
            <button
              onClick={() => setShowAddForm(false)}
              className="px-6 py-3 bg-card border border-border text-foreground font-medium rounded-xl"
            >
              إلغاء
            </button>
          </div>
        </div>
      )}

      {/* Users Table */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-background border-b border-border">
            <tr>
              <th className="text-right p-4 text-muted-foreground font-semibold">المستخدم</th>
              <th className="text-center p-4 text-muted-foreground font-semibold">اسم المستخدم</th>
              <th className="text-center p-4 text-muted-foreground font-semibold">البريد الإلكتروني</th>
              <th className="text-center p-4 text-muted-foreground font-semibold">الصلاحية</th>
              <th className="text-center p-4 text-muted-foreground font-semibold">إجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-background/50 transition-colors">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-orange-400 rounded-full flex items-center justify-center text-primary-foreground font-bold">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-foreground">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.phone || '-'}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-center text-muted-foreground font-mono">{user.username}</td>
                <td className="p-4 text-center text-muted-foreground">{user.email || '-'}</td>
                <td className="p-4 text-center">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 w-fit mx-auto ${
                    user.role === 'admin'
                      ? 'bg-primary/20 text-primary'
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    <Shield className="h-3 w-3" />
                    {user.role === 'admin' ? 'مدير' : 'كاشير'}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex justify-center">
                    <button
                      onClick={() => onDeleteUser(user.id)}
                      disabled={user.id === currentUser.id}
                      className="w-9 h-9 bg-background hover:bg-destructive/10 text-destructive rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                      title={user.id === currentUser.id ? 'لا يمكن حذف المستخدم الحالي' : 'حذف المستخدم'}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
