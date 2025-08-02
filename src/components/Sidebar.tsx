import { useTheme } from "@/contexts/ThemeContext";
import { Link, useLocation } from "react-router-dom";
import { Home, Info, Mail } from "lucide-react";

const Sidebar = () => {
  const { theme } = useTheme();
  const location = useLocation();

  if (theme !== "theme2") return null;

  const navItems = [
    { icon: Home, label: "Home", href: "/" },
    { icon: Info, label: "About", href: "/about" },
    { icon: Mail, label: "Contact", href: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className="hidden lg:block w-64 bg-card border-r border-border h-[calc(100vh-4rem)] sticky top-16 slide-in-left overflow-y-auto">
      <div className="p-4 lg:p-6">
        <div className="space-y-6 lg:space-y-8">
          <Link
            to="/"
            className="flex items-center space-x-2 theme-transition hover:scale-105"
          >
            <div className="h-7 w-7 md:h-8 md:w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xs md:text-sm">
                TF
              </span>
            </div>
            <span className="font-bold text-lg md:text-xl">ThemeForge</span>
          </Link>
          <nav className="space-y-1 lg:space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`flex items-center space-x-2 lg:space-x-3 px-2 lg:px-3 py-2 rounded-lg theme-transition text-sm lg:text-base ${
                    isActive(item.href)
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  }`}
                >
                  <Icon className="h-4 w-4 lg:h-5 lg:w-5 flex-shrink-0" />
                  <span className="font-playfair">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
