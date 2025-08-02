import { useTheme } from "@/contexts/ThemeContext";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Lightbulb, Palette, Code, Users } from "lucide-react";
import { cn } from "@/lib/utils";

export default function About() {
  const { theme } = useTheme();

  const features = [
    {
      id: 1,
      icon: Palette,
      title: "Dynamic Theming",
      description:
        "Three completely different visual experiences with just one click.",
    },
    {
      id: 2,
      icon: Code,
      title: "Modern Technology",
      description:
        "Built with React, TypeScript, and Tailwind CSS for optimal performance.",
    },
    {
      id: 3,
      icon: Lightbulb,
      title: "Innovative Design",
      description:
        "Each theme changes not just colors, but layouts, fonts, and user experience.",
    },
    {
      id: 4,
      icon: Users,
      title: "User-Centric",
      description:
        "Designed with different user preferences and accessibility needs in mind.",
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div
        className={cn(
          theme === "theme1" && "layout-minimal",
          theme === "theme3" && "layout-grid",
          theme === "theme2" && "px-6"
        )}
      >
        <section className="text-center mb-16 fade-in">
          <h1
            className={cn(
              "font-bold mb-6",
              theme === "theme1" && "text-4xl md:text-5xl",
              theme === "theme2" && "text-5xl md:text-6xl font-playfair",
              theme === "theme3" && "text-3xl md:text-4xl font-pacifico"
            )}
          >
            About Our Vision
          </h1>
          <p
            className={cn(
              "max-w-3xl mx-auto mb-8 text-muted-foreground",
              theme === "theme1" && "text-lg",
              theme === "theme2" && "text-xl font-playfair",
              theme === "theme3" && "text-lg"
            )}
          >
            ThemeForge represents a new approach to web applications where the
            entire user experience can transform dynamically. We believe that
            different users prefer different interfaces, and our multi-theme
            system caters to diverse preferences and use cases.
          </p>
        </section>
        <section className="mb-16">
          <h2
            className={cn(
              "text-center font-bold mb-12",
              theme === "theme1" && "text-3xl",
              theme === "theme2" && "text-4xl font-playfair",
              theme === "theme3" && "text-3xl font-pacifico"
            )}
          >
            Key Features
          </h2>

          <div
            className={cn(
              "grid gap-6",
              theme === "theme1" && "grid-cols-1 md:grid-cols-2",
              theme === "theme2" && "grid-cols-1 lg:grid-cols-2",
              theme === "theme3" && "grid-cols-1 sm:grid-cols-2"
            )}
          >
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={feature.id}
                  className="theme-transition hover:shadow-lg slide-in-left"
                >
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle
                        className={cn(
                          theme === "theme2" && "font-playfair",
                          theme === "theme3" && "font-pacifico text-lg"
                        )}
                      >
                        {feature.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription
                      className={`${
                        theme === "theme2" ? "font-playfair text-base" : ""
                      }`}
                    >
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
