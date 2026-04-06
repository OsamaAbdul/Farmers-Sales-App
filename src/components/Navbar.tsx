import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, LogOut, User, ShoppingCart } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, profile, userRole, signOut } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const roleBadge = userRole
    ? { farmer: "🌾 Farmer", buyer: "🛒 Buyer", agro_company: "🏢 Agro-Co" }[userRole]
    : null;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-heading font-bold text-lg">
            F
          </span>
          <span className="font-heading text-xl font-bold text-foreground tracking-tight">
            armer Sales App
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <a href="/#features" className="text-muted-foreground hover:text-foreground font-medium transition-colors">Features</a>
          <Link to="/marketplace" className="text-muted-foreground hover:text-foreground font-medium transition-colors">Marketplace</Link>
          <a href="/#how-it-works" className="text-muted-foreground hover:text-foreground font-medium transition-colors">How It Works</a>
          <Link to="/grants" className="text-muted-foreground hover:text-foreground font-medium transition-colors">Grants</Link>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative"
            onClick={() => navigate("/cart")}
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border-2 border-background animate-in zoom-in duration-300">
                {cartCount}
              </span>
            )}
          </Button>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2">
                  <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="w-4 h-4 text-primary" />
                  </div>
                  <span className="max-w-[120px] truncate">{profile?.full_name || user.email}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {roleBadge && (
                  <DropdownMenuItem disabled className="text-xs text-muted-foreground">
                    {roleBadge}
                  </DropdownMenuItem>
                )}
                {user && (
                  <DropdownMenuItem onClick={() => navigate("/dashboard")}>
                    <User className="w-4 h-4 mr-2" /> Dashboard
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem onClick={handleSignOut} className="text-destructive">
                  <LogOut className="w-4 h-4 mr-2" /> Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate("/auth")}>Login</Button>
              <Button variant="nav-cta" size="sm" onClick={() => navigate("/auth")}>Register</Button>
            </>
          )}
        </div>

        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-card border-b border-border px-4 pb-4 space-y-3 animate-fade-up">
          <a href="/#features" className="block text-muted-foreground hover:text-foreground font-medium py-2">Features</a>
          <Link to="/marketplace" className="block text-muted-foreground hover:text-foreground font-medium py-2">Marketplace</Link>
          <a href="/#how-it-works" className="block text-muted-foreground hover:text-foreground font-medium py-2">How It Works</a>
          <Link to="/grants" className="block text-muted-foreground hover:text-foreground font-medium py-2">Grants</Link>
          <div className="flex gap-3 pt-2">
            {user ? (
              <Button variant="ghost" size="sm" className="flex-1" onClick={handleSignOut}>
                <LogOut className="w-4 h-4 mr-2" /> Sign out
              </Button>
            ) : (
              <>
                <Button variant="ghost" size="sm" className="flex-1" onClick={() => navigate("/auth")}>Login</Button>
                <Button variant="nav-cta" size="sm" className="flex-1" onClick={() => navigate("/auth")}>Register</Button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
