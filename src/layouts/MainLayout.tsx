import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import {
  ShoppingCart,
  User,
  LogOut,
  Menu,
  X,
  Leaf,
  Package,
  LayoutDashboard,
  Bug,
  BookOpen,
  Bot,
  Sprout,
  Globe,
} from "lucide-react";
import { useState } from "react";

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const { language, setLanguage, t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path: string) => location.pathname === path;

  // Determine which links to show based on Role
  let allLinks: any[] = [];
  let desktopLeftLinks: any[] = [];
  let desktopRightLinks: any[] = [];

  const platformLinks = [
    { to: "/disease-detection", label: t("nav_disease"), icon: Bug },
    { to: "/education", label: t("nav_education"), icon: BookOpen },
    { to: "/crop-recommendation", label: t("nav_crop"), icon: Sprout },
    { to: "/chatbot", label: t("nav_chatbot"), icon: Bot },
  ];

  const ecommerceLinks = [
    { to: "/products", label: t("nav_products"), icon: Package },
  ];

  if (!user) {
    // Unauthenticated: see everything to entice registration
    desktopLeftLinks = [...platformLinks, ...ecommerceLinks];
    allLinks = desktopLeftLinks;
  } else if (user.role === "buyer") {
    // Buyer: strictly e-commerce
    desktopLeftLinks = [...ecommerceLinks];
    desktopRightLinks = [
      { to: "/dashboard", label: t("nav_dashboard"), icon: LayoutDashboard },
      { to: "/cart", label: t("nav_cart"), icon: ShoppingCart },
      { to: "/profile", label: t("nav_profile"), icon: User },
    ];
    allLinks = [...desktopLeftLinks, ...desktopRightLinks];
  } else {
    // Farmer: sees everything
    desktopLeftLinks = [...platformLinks, ...ecommerceLinks];
    desktopRightLinks = [
      { to: "/dashboard", label: t("nav_dashboard"), icon: LayoutDashboard },
      { to: "/cart", label: t("nav_cart"), icon: ShoppingCart }, // Enable Cart for Farmers to buy
      { to: "/profile", label: t("nav_profile"), icon: User },
    ];
    allLinks = [...desktopLeftLinks, ...desktopRightLinks];
  }

  const langOptions: { code: "en" | "hi" | "mr"; label: string }[] = [
    { code: "en", label: "English" },
    { code: "hi", label: "हिन्दी" },
    { code: "mr", label: "मराठी" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-50 glass border-b backdrop-blur-xl bg-background/80">
        <div className="container flex h-16 items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 font-serif text-xl text-primary hover:opacity-80 transition"
          >
            <img src="/AgriAssist_half_logo.png" alt="AgriAssist" className="h-8 max-w-[180px] object-contain" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {desktopLeftLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                <Button
                  variant={isActive(link.to) ? "default" : "ghost"}
                  size="sm"
                  className="gap-1.5 text-xs"
                >
                  <link.icon className="h-3.5 w-3.5" />
                  {link.label}
                </Button>
              </Link>
            ))}

            {desktopRightLinks.length > 0 && (
              <div className="w-px h-6 bg-border mx-1" />
            )}

            {desktopRightLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                <Button
                  variant={isActive(link.to) ? "default" : "ghost"}
                  size="sm"
                  className="gap-1.5 text-xs"
                >
                  <link.icon className="h-3.5 w-3.5" />
                  {link.label}
                  {link.to === "/cart" && count > 0 && (
                    <span className="ml-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-accent-foreground text-[10px] font-bold">
                      {count}
                    </span>
                  )}
                </Button>
              </Link>
            ))}

            {/* Language Switcher */}
            <div className="relative ml-1">
              <Button
                variant="ghost"
                size="sm"
                className="gap-1.5 text-xs"
                onClick={() => setLangOpen(!langOpen)}
              >
                <Globe className="h-3.5 w-3.5" />
                {langOptions.find((l) => l.code === language)?.label}
              </Button>
              {langOpen && (
                <div className="absolute right-0 top-full mt-1 bg-popover border rounded-lg shadow-lg py-1 min-w-[120px] z-50">
                  {langOptions.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLanguage(l.code);
                        setLangOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs hover:bg-muted transition ${
                        language === l.code ? "font-bold text-primary" : ""
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {user ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="gap-1.5 text-xs text-destructive ml-1"
              >
                <LogOut className="h-3.5 w-3.5" />
                {t("nav_logout")}
              </Button>
            ) : (
              <Link to="/login">
                <Button size="sm" className="ml-1 text-xs">
                  {t("nav_login")}
                </Button>
              </Link>
            )}
          </nav>

          {/* Mobile toggle */}
          <button className="lg:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="lg:hidden border-t bg-card p-4 animate-fade-in">
            <nav className="flex flex-col gap-1.5">
              {allLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                >
                  <Button
                    variant={isActive(link.to) ? "default" : "ghost"}
                    className="w-full justify-start gap-2"
                    size="sm"
                  >
                    <link.icon className="h-4 w-4" />
                    {link.label}
                    {link.to === "/cart" && count > 0 && (
                      <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-accent text-accent-foreground text-xs font-bold">
                        {count}
                      </span>
                    )}
                  </Button>
                </Link>
              ))}

              {/* Mobile Language Switcher */}
              <div className="border-t pt-2 mt-2">
                <p className="text-xs text-muted-foreground mb-1.5 px-3">Language</p>
                <div className="flex gap-1.5 px-3">
                  {langOptions.map((l) => (
                    <Button
                      key={l.code}
                      variant={language === l.code ? "default" : "outline"}
                      size="sm"
                      onClick={() => {
                        setLanguage(l.code);
                        setMobileOpen(false);
                      }}
                      className="text-xs flex-1"
                    >
                      {l.label}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="border-t pt-2 mt-2">
                {user ? (
                  <Button
                    variant="ghost"
                    onClick={handleLogout}
                    className="w-full justify-start gap-2 text-destructive"
                    size="sm"
                  >
                    <LogOut className="h-4 w-4" />
                    {t("nav_logout")}
                  </Button>
                ) : (
                  <Link to="/login" onClick={() => setMobileOpen(false)}>
                    <Button className="w-full">{t("nav_login")}</Button>
                  </Link>
                )}
              </div>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t bg-card py-6">
        <div className="container text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} AgriAssist. Smart farming for everyone 🌱
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
