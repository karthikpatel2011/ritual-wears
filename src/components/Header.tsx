import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Menu, X, ShoppingCart, User, LogOut, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCart } from "@/contexts/CartContext";
import { getCurrentUser, signOut } from "@/lib/storage";
import { toast } from "sonner";
import AuthModal from "@/components/AuthModal";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { totalItems } = useCart();

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const currentUser = await getCurrentUser();
    setUser(currentUser);
  };

  const handleSignOut = async () => {
    await signOut();
    setUser(null);
    toast.success("Signed out successfully");
    navigate("/");
  };

  const handleAuthSuccess = () => {
    setIsAuthModalOpen(false);
    checkUser(); // Refresh user state
    toast.success("Welcome back!");
  };

  const handleNavClick = (href: string) => {
    if (href.startsWith("#")) {
      // Anchor link - navigate to home first if not there, then scroll
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => {
          const element = document.querySelector(href);
          element?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      } else {
        const element = document.querySelector(href);
        element?.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // Regular route
      navigate(href);
    }
    setIsMenuOpen(false);
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "Orders", href: "/orders" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex items-center justify-between h-14 sm:h-16 lg:h-20">
          {/* Logo */}
          <button onClick={() => navigate("/")} className="flex items-center gap-2 sm:gap-3 group">
            <span className="font-serif text-base sm:text-lg lg:text-2xl tracking-[0.15em] sm:tracking-[0.2em] text-foreground group-hover:text-accent transition-colors duration-300">
              RITUAL WEARS
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-accent after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.name}
              </button>
            ))}

            {/* Legal Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300">
                  Legal
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem onClick={() => navigate("/terms")}>
                  Terms & Conditions
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/privacy")}>
                  Privacy Policy
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/returns")}>
                  Return Policy
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            {/* User Profile Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="hero-ghost"
                  size="sm"
                  className="gap-2"
                >
                  <User className="w-4 h-4" />
                  {user ? user.email?.split('@')[0] : 'Account'}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                {user ? (
                  <>
                    <DropdownMenuLabel>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium">{user.displayName || 'User'}</span>
                        <span className="text-xs text-muted-foreground">{user.email}</span>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => navigate("/orders")}>
                      <Package className="w-4 h-4 mr-2" />
                      My Orders
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleSignOut}>
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </DropdownMenuItem>
                  </>
                ) : (
                  <>
                    <DropdownMenuLabel>Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => setIsAuthModalOpen(true)}>
                      <User className="w-4 h-4 mr-2" />
                      Sign In / Sign Up
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Cart Button */}
            <Button
              variant="hero-ghost"
              size="sm"
              onClick={() => navigate("/cart")}
              className="gap-2 relative"
            >
              <ShoppingCart className="w-4 h-4" />
              Cart ({totalItems})
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-accent-foreground text-xs rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Button>
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-2 sm:gap-3">
            {/* Mobile Cart Button */}
            <button
              onClick={() => navigate("/cart")}
              className="relative p-2 text-foreground hover:text-accent transition-colors touch-manipulation"
              aria-label="Shopping cart"
            >
              <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 sm:w-5 sm:h-5 bg-accent text-accent-foreground text-[10px] sm:text-xs rounded-full flex items-center justify-center font-semibold">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-foreground p-2 touch-manipulation"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-background border-t border-border">
          <nav className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-4 sm:gap-6">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="text-sm sm:text-base tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300 text-left py-2 touch-manipulation"
              >
                {link.name}
              </button>
            ))}

            {/* Mobile Legal Links */}
            <div className="border-t border-border pt-4 mt-2 flex flex-col gap-3">
              <div className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-foreground mb-1">
                LEGAL
              </div>
              <button
                onClick={() => { navigate("/terms"); setIsMenuOpen(false); }}
                className="text-xs sm:text-sm tracking-wider uppercase text-muted-foreground hover:text-foreground transition-colors text-left py-2 touch-manipulation"
              >
                Terms & Conditions
              </button>
              <button
                onClick={() => { navigate("/privacy"); setIsMenuOpen(false); }}
                className="text-xs sm:text-sm tracking-wider uppercase text-muted-foreground hover:text-foreground transition-colors text-left py-2 touch-manipulation"
              >
                Privacy Policy
              </button>
              <button
                onClick={() => { navigate("/returns"); setIsMenuOpen(false); }}
                className="text-xs sm:text-sm tracking-wider uppercase text-muted-foreground hover:text-foreground transition-colors text-left py-2 touch-manipulation"
              >
                Return Policy
              </button>
            </div>

            {/* Mobile User Actions */}
            <div className="border-t border-border pt-4 flex flex-col gap-3">
              {user ? (
                <>
                  <div className="text-sm text-muted-foreground mb-2">
                    <div className="font-medium text-foreground">{user.displayName || 'User'}</div>
                    <div className="text-xs">{user.email}</div>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-2 min-h-[44px] touch-manipulation"
                    onClick={() => { navigate("/orders"); setIsMenuOpen(false); }}
                  >
                    <Package className="w-4 h-4" />
                    My Orders
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-2 min-h-[44px] touch-manipulation"
                    onClick={handleSignOut}
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </Button>
                </>
              ) : (
                <Button
                  variant="hero"
                  className="w-full min-h-[44px] touch-manipulation"
                  onClick={() => { setIsAuthModalOpen(true); setIsMenuOpen(false); }}
                >
                  <User className="w-4 h-4 mr-2" />
                  Sign In / Sign Up
                </Button>
              )}
            </div>

            <Button
              variant="hero"
              size="default"
              className="mt-2 min-h-[44px] touch-manipulation"
              onClick={() => handleNavClick("/shop")}
            >
              Shop Now
            </Button>
          </nav>
        </div>
      )}

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
      />
    </header>
  );
};

export default Header;

