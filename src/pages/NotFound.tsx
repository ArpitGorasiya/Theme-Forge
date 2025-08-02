import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, AlertCircle } from "lucide-react";

const NotFound = () => {
  const location = useLocation();
  const { theme } = useTheme();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className={theme === 'theme1' ? 'layout-minimal' : theme === 'theme3' ? 'layout-grid' : 'max-w-md w-full'}>
        <Card className="text-center theme-transition scale-in">
          <CardHeader>
            <div className="mx-auto w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-4">
              <AlertCircle className="h-8 w-8 text-destructive" />
            </div>
            <CardTitle className={`${
              theme === 'theme1' ? 'text-4xl' :
              theme === 'theme2' ? 'text-5xl font-playfair' :
              'text-3xl font-pacifico'
            }`}>
              404
            </CardTitle>
            <CardDescription className={`text-lg ${
              theme === 'theme2' ? 'font-playfair' : ''
            }`}>
              Oops! This page doesn't exist in any of our themes.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              The page you're looking for might have been moved, deleted, or doesn't exist.
            </p>
            <Button asChild className="theme-transition">
              <Link to="/" className="flex items-center space-x-2">
                <Home className="h-4 w-4" />
                <span>Return to Home</span>
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default NotFound;
