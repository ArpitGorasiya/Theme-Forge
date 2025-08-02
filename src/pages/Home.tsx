import { useTheme } from "@/contexts/ThemeContext";
import { useProducts } from "@/hooks/useProducts";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, Zap, Heart, Users } from "lucide-react";

const Home = () => {
  const { theme } = useTheme();
  const { products, loading, error } = useProducts();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-destructive">Error</CardTitle>
            <CardDescription>{error}</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  const featuredProducts = products.slice(0, theme === "theme3" ? 9 : 6);
  const stats = [
    { icon: ShoppingBag, label: "Products", value: products.length },
    { icon: Users, label: "Happy Customers", value: "10K+" },
    { icon: Heart, label: "Reviews", value: "25K+" },
    { icon: Zap, label: "Fast Delivery", value: "24h" },
  ];

  return (
    <div className="min-h-screen">
      <section className="py-8 md:py-16 lg:py-20 fade-in">
        <div
          className={
            theme === "theme1"
              ? "layout-minimal"
              : theme === "theme3"
              ? "layout-grid"
              : "px-4 md:px-6"
          }
        >
          <div className="text-center space-y-4 md:space-y-6">
            <Badge
              variant="secondary"
              className="mb-2 md:mb-4 text-xs md:text-sm"
            >
              Welcome to ThemeForge
            </Badge>
            <h1
              className={`font-bold leading-tight px-2 ${
                theme === "theme1"
                  ? "text-3xl md:text-5xl lg:text-6xl"
                  : theme === "theme2"
                  ? "text-3xl md:text-6xl lg:text-7xl font-playfair"
                  : "text-2xl md:text-4xl lg:text-5xl font-pacifico"
              }`}
            >
              {theme === "theme1" && "Minimalist Shopping Experience"}
              {theme === "theme2" && "Elegant & Sophisticated Store"}
              {theme === "theme3" && "Fun & Colorful Marketplace!"}
            </h1>
            <p
              className={`max-w-2xl mx-auto px-4 ${
                theme === "theme1"
                  ? "text-base md:text-lg text-muted-foreground"
                  : theme === "theme2"
                  ? "text-lg md:text-xl text-muted-foreground font-playfair"
                  : "text-base md:text-lg text-muted-foreground"
              }`}
            >
              Discover amazing products with our dynamic theme switching
              experience. Each theme offers a completely different shopping
              journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center px-4">
              <Button size="lg" className="theme-transition w-full sm:w-auto">
                Shop Now
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="theme-transition w-full sm:w-auto"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 border-t">
        <div
          className={
            theme === "theme1"
              ? "layout-minimal"
              : theme === "theme3"
              ? "layout-grid"
              : "px-4 md:px-6"
          }
        >
          <div
            className={`grid gap-4 md:gap-6 ${
              theme === "theme2"
                ? "grid-cols-2 lg:grid-cols-4"
                : "grid-cols-2 lg:grid-cols-4"
            }`}
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card
                  key={index}
                  className="text-center slide-in-left theme-transition hover:shadow-md"
                >
                  <CardContent className="pt-4 md:pt-6 px-2 md:px-4">
                    <Icon className="h-6 w-6 md:h-8 md:w-8 mx-auto mb-2 text-primary" />
                    <div className="text-xl md:text-2xl font-bold">
                      {stat.value}
                    </div>
                    <div className="text-xs md:text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div
          className={
            theme === "theme1"
              ? "layout-minimal"
              : theme === "theme3"
              ? "layout-grid"
              : "px-4 md:px-6"
          }
        >
          <div className="text-center mb-8 md:mb-12">
            <h2
              className={`font-bold mb-2 md:mb-4 ${
                theme === "theme1"
                  ? "text-2xl md:text-3xl"
                  : theme === "theme2"
                  ? "text-3xl md:text-4xl font-playfair"
                  : "text-2xl md:text-3xl font-pacifico"
              }`}
            >
              Featured Products
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base px-4">
              Handpicked selection of our best products, beautifully displayed
              in our current theme.
            </p>
          </div>

          <div
            className={`grid gap-4 md:gap-6 ${
              theme === "theme1"
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                : theme === "theme2"
                ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3"
                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3"
            }`}
          >
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-8 md:mt-12">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              View All Products
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
