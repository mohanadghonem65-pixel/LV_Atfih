import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  BarChart3, 
  Users, 
  Settings,
  ChevronRight
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';

interface AppSidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  isAdmin: boolean;
}

const menuItems = [
  { id: 'dashboard', title: 'لوحة التحكم', icon: LayoutDashboard },
  { id: 'pos', title: 'نقطة البيع', icon: ShoppingCart },
  { id: 'products', title: 'إدارة المنتجات', icon: Package },
  { id: 'reports', title: 'التقارير', icon: BarChart3 },
  { id: 'users', title: 'إدارة المستخدمين', icon: Users, adminOnly: true },
  { id: 'settings', title: 'الإعدادات', icon: Settings, adminOnly: true },
];

export function AppSidebar({ currentPage, onPageChange, isAdmin }: AppSidebarProps) {
  const { state } = useSidebar();
  const isCollapsed = state === 'collapsed';

  const filteredItems = menuItems.filter(item => !item.adminOnly || isAdmin);

  return (
    <Sidebar 
      side="right"
      className="border-l border-sidebar-border bg-sidebar"
      collapsible="icon"
    >
      <SidebarContent className="pt-4">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {filteredItems.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    onClick={() => onPageChange(item.id)}
                    className={cn(
                      'flex items-center gap-3 px-4 py-3 rounded-xl transition-all cursor-pointer',
                      'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                      currentPage === item.id && 
                        'bg-primary/15 text-primary border-r-4 border-primary font-bold'
                    )}
                    tooltip={item.title}
                  >
                    <item.icon className="h-5 w-5 shrink-0" />
                    <span className={cn(
                      'font-medium transition-opacity',
                      isCollapsed && 'opacity-0 w-0'
                    )}>
                      {item.title}
                    </span>
                    {currentPage === item.id && !isCollapsed && (
                      <ChevronRight className="mr-auto h-4 w-4 text-primary" />
                    )}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
