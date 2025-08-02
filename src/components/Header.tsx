import { Theme, useTheme } from "@/contexts/ThemeContext";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Palette, Sparkles, Grid3x3, Menu } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Header() {
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const themeOptions = [
    { value: "theme1", label: "Minimal Light", icon: Palette },
    { value: "theme2", label: "Dark Sidebar", icon: Sparkles },
    { value: "theme3", label: "Colorful Grid", icon: Grid3x3 },
  ];

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 theme-transition">
      <div className="container flex h-14 md:h-16 items-center justify-between px-4">
        <div className="flex items-center space-x-4 md:space-x-6">
          {theme !== "theme2" && (
            <>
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
              <nav className="hidden md:flex items-center space-x-4 lg:space-x-6 text-sm font-medium">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={`theme-transition hover:text-foreground/80 px-2 py-1 rounded-md ${
                      isActive(item.href)
                        ? "text-foreground bg-accent"
                        : "text-foreground/60"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </>
          )}
        </div>

        <div className="flex items-center space-x-2">
          <Select
            value={theme}
            onValueChange={(value: Theme) => setTheme(value)}
          >
            <SelectTrigger className="w-36 md:w-44 text-xs md:text-sm h-8 md:h-10">
              <SelectValue />
            </SelectTrigger>
            <SelectContent
              className={cn(
                theme === "theme1" && "bg-white",
                theme === "theme2" && "bg-black",
                theme === "theme3" && "bg-pink-50"
              )}
            >
              {themeOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <SelectItem key={option.value} value={option.value}>
                    <div className="flex items-center space-x-2">
                      <Icon className="h-3 w-3 md:h-4 md:w-4" />
                      <span className="text-xs md:text-sm">{option.label}</span>
                    </div>
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="md:hidden h-8 w-8 p-0"
              >
                <Menu className="h-4 w-4" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <div className="flex flex-col space-y-6 mt-6">
                <div className="space-y-3">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      className={`block px-3 py-2 rounded-md text-sm font-medium theme-transition ${
                        isActive(item.href)
                          ? "text-foreground bg-accent"
                          : "text-foreground/60 hover:text-foreground hover:bg-accent/50"
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
