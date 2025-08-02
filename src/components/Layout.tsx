import { ReactNode } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { Header } from "./Header";
import Sidebar from "./Sidebar";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const { theme, isTransitioning } = useTheme();

  return (
    <div
      className={`min-h-screen theme-transition ${
        isTransitioning ? "opacity-90" : "opacity-100"
      }`}
    >
      <Header />

      {theme === "theme2" ? (
        <div className="layout-sidebar">
          <Sidebar />
          <main className="flex-1 theme-transition w-full overflow-x-hidden">
            <div className="lg:hidden p-4 md:p-6">{children}</div>
            <div className="hidden lg:block">{children}</div>
          </main>
        </div>
      ) : (
        <main className="theme-transition">{children}</main>
      )}
    </div>
  );
};

export default Layout;
