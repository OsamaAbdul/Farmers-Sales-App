import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Settings, 
  LogOut, 
  Menu,
  X,
  Store,
  FileText,
  Briefcase
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";

const SidebarItem = ({ 
  to, 
  icon: Icon, 
  label, 
  active, 
  onClick 
}: { 
  to: string; 
  icon: any; 
  label: string; 
  active: boolean;
  onClick?: () => void;
}) => (
  <Link
    to={to}
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
      active 
        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
        : "text-muted-foreground hover:bg-muted hover:text-foreground"
    }`}
  >
    <Icon className="w-5 h-5" />
    <span className="font-medium">{label}</span>
  </Link>
);

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const { signOut, userRole, profile } = useAuth();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const farmerMenuItems = [
    { to: "/dashboard", icon: LayoutDashboard, label: "Overview" },
    { to: "/dashboard/products", icon: Package, label: "My Products" },
    { to: "/dashboard/orders", icon: ShoppingBag, label: "Orders" },
    { to: "/dashboard/grant-applications", icon: FileText, label: "Grants" },
  ];

  const buyerMenuItems = [
    { to: "/dashboard", icon: LayoutDashboard, label: "Overview" },
    { to: "/dashboard/my-orders", icon: ShoppingBag, label: "My Orders" },
    { to: "/marketplace", icon: Store, label: "Marketplace" },
  ];

  const menuItems = userRole === "farmer" ? farmerMenuItems : buyerMenuItems;

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <div className="h-screen bg-background flex flex-col md:flex-row overflow-hidden">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between px-4 py-4 border-b border-border bg-card sticky top-0 z-50">
        <Link to="/" className="flex items-center gap-2">
          <Store className="w-6 h-6 text-primary" />
          <span className="font-heading font-bold text-xl text-foreground">FarmFresh</span>
        </Link>
        <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </Button>
      </header>

      {/* Sidebar */}
      <aside className={`
        fixed inset-0 z-40 bg-card border-r border-border transition-transform duration-300 md:static md:translate-x-0 md:flex md:w-64 md:flex-col md:h-full
        ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        <div className="p-6 hidden md:block">
          <Link to="/" className="flex items-center gap-2">
            <Store className="w-8 h-8 text-primary" />
            <span className="font-heading font-bold text-2xl text-foreground">FarmFresh</span>
          </Link>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 mb-4">
            Menu
          </p>
          {menuItems.map((item) => (
            <SidebarItem
              key={item.to}
              {...item}
              active={location.pathname === item.to}
              onClick={() => setIsMobileMenuOpen(false)}
            />
          ))}
          
          <div className="pt-8">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 mb-4">
              Account
            </p>
            <SidebarItem
              to="/dashboard/settings"
              icon={Settings}
              label="Settings"
              active={location.pathname === "/dashboard/settings"}
            />
            <button
              onClick={handleSignOut}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-destructive hover:bg-destructive/10 transition-all duration-200 mt-2"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </nav>

        {/* User Profile Info */}
        <div className="p-4 border-t border-border mt-auto">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
              {profile?.full_name?.charAt(0) || "U"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-foreground truncate">{profile?.full_name || "User"}</p>
              <p className="text-xs text-muted-foreground capitalize">{userRole}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 overflow-y-auto p-4 md:p-8 lg:p-10">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
