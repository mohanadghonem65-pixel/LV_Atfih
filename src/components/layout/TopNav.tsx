import { LogOut, Menu } from 'lucide-react';
import { User } from '@/types/pos';
import { SidebarTrigger } from '@/components/ui/sidebar';

interface TopNavProps {
  currentUser: User;
  onLogout: () => void;
}

export function TopNav({ currentUser, onLogout }: TopNavProps) {
  return (
    <header className="bg-background border-b-2 border-primary shadow-lg sticky top-0 z-50">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left Side: Logo & Menu */}
        <div className="flex items-center gap-4">
          <SidebarTrigger className="text-foreground hover:text-primary transition-colors">
            <Menu className="h-6 w-6" />
          </SidebarTrigger>
          
          <a href="#" className="flex items-center gap-3">
            <span className="text-3xl">👟</span>
            <span className="text-2xl font-black bg-gradient-to-l from-primary to-orange-400 bg-clip-text text-transparent">
              LV ATFIH
            </span>
          </a>
        </div>

        {/* Right Side: User Info & Logout */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-gradient-to-br from-primary to-orange-400 rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg">
              {currentUser.name.charAt(0)}
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="text-foreground font-semibold text-sm">
                {currentUser.name}
              </span>
              <span className="text-muted-foreground text-xs">
                {currentUser.role === 'admin' ? 'مدير' : 'كاشير'}
              </span>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary border border-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition-all font-medium"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">خروج</span>
          </button>
        </div>
      </div>
    </header>
  );
}
