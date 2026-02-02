import { Search, Settings, LogOut } from 'lucide-react';
import { User } from '@/types/pos';

interface HeaderProps {
  currentUser: User;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  showAdmin: boolean;
  onToggleAdmin: () => void;
  onLogout: () => void;
}

export function Header({
  currentUser,
  searchQuery,
  onSearchChange,
  showAdmin,
  onToggleAdmin,
  onLogout,
}: HeaderProps) {
  return (
    <div className="bg-background p-4 flex justify-between items-center z-10 border-b border-border shadow-lg">
      <div className="flex items-center gap-4">
        <h1 className="text-3xl font-black tracking-tighter uppercase italic text-primary">
          LV Atfih
        </h1>
        <div className="h-6 w-px bg-border"></div>
        <div className="flex flex-col">
          <span className="text-[10px] text-secondary font-black uppercase opacity-60 leading-none">
            {currentUser.name}
          </span>
          <span className="text-[8px] text-primary font-bold uppercase">
            {currentUser.role === 'admin' ? 'مدير النظام' : 'كاشير'}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative">
          <input
            type="text"
            placeholder="ابحث عن موديل..."
            className="pr-10 pl-4 py-2 rounded-xl bg-secondary text-secondary-foreground placeholder-muted-foreground focus:ring-4 focus:ring-primary outline-none w-64 transition-all font-bold"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <Search className="absolute right-3 top-2.5 text-secondary-foreground" size={18} />
        </div>

        {currentUser.role === 'admin' && (
          <button
            onClick={onToggleAdmin}
            className={`p-2.5 rounded-xl transition-all border-2 ${
              showAdmin
                ? 'bg-primary text-primary-foreground rotate-90 border-primary'
                : 'bg-secondary text-secondary-foreground border-secondary hover:bg-primary hover:border-primary'
            }`}
          >
            <Settings size={22} />
          </button>
        )}

        <button
          onClick={onLogout}
          className="p-2.5 bg-destructive text-destructive-foreground rounded-xl hover:bg-background hover:text-destructive transition-all border-2 border-destructive"
        >
          <LogOut size={22} />
        </button>
      </div>
    </div>
  );
}
