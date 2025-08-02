import { useTheme } from "@/contexts/ThemeContext";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Github, Twitter, Linkedin } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { theme } = useTheme();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thanks for your message. We'll get back to you soon.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: "hello@themeforge.com" },
    { icon: Phone, label: "Phone", value: "+91 9876543210" },
    { icon: MapPin, label: "Address", value: "India" },
  ];

  const socialLinks = [
    { icon: Github, label: "GitHub", href: "#" },
    { icon: Twitter, label: "Twitter", href: "#" },
    { icon: Linkedin, label: "LinkedIn", href: "#" },
  ];

  return (
    <div className="min-h-screen py-12">
      <div
        className={
          theme === "theme1"
            ? "layout-minimal"
            : theme === "theme3"
            ? "layout-grid"
            : "px-6"
        }
      >
        <section className="text-center mb-16 fade-in">
          <h1
            className={`font-bold mb-6 ${
              theme === "theme1"
                ? "text-4xl md:text-5xl"
                : theme === "theme2"
                ? "text-5xl md:text-6xl font-playfair"
                : "text-3xl md:text-4xl font-pacifico"
            }`}
          >
            Get in Touch
          </h1>
          <p
            className={`max-w-2xl mx-auto ${
              theme === "theme1"
                ? "text-lg text-muted-foreground"
                : theme === "theme2"
                ? "text-xl text-muted-foreground font-playfair"
                : "text-lg text-muted-foreground"
            }`}
          >
            Have questions about ThemeForge? Want to collaborate or provide
            feedback? We'd love to hear from you!
          </p>
        </section>

        <div
          className={`grid gap-12 ${
            theme === "theme2"
              ? "lg:grid-cols-1 xl:grid-cols-2"
              : "lg:grid-cols-2"
          }`}
        >
          <div className="space-y-6">
            <Card className="theme-transition slide-in-left">
              <CardHeader>
                <CardTitle
                  className={`${
                    theme === "theme2"
                      ? "font-playfair text-2xl"
                      : theme === "theme3"
                      ? "font-pacifico text-xl"
                      : "text-2xl"
                  }`}
                >
                  Contact Information
                </CardTitle>
                <CardDescription>
                  Reach out to us through any of these channels.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium">{info.label}</div>
                        <div className="text-sm text-muted-foreground">
                          {info.value}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            <Card className="theme-transition slide-in-left">
              <CardHeader>
                <CardTitle
                  className={`${
                    theme === "theme2"
                      ? "font-playfair text-xl"
                      : theme === "theme3"
                      ? "font-pacifico text-lg"
                      : "text-xl"
                  }`}
                >
                  Follow Us
                </CardTitle>
                <CardDescription>
                  Stay updated with our latest developments.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <Button
                        key={index}
                        variant="outline"
                        size="icon"
                        className="theme-transition hover:scale-110"
                        asChild
                      >
                        <a href={social.href} aria-label={social.label}>
                          <Icon className="h-4 w-4" />
                        </a>
                      </Button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="theme-transition scale-in">
            <CardHeader>
              <CardTitle
                className={`${
                  theme === "theme2"
                    ? "font-playfair text-2xl"
                    : theme === "theme3"
                    ? "font-pacifico text-xl"
                    : "text-2xl"
                }`}
              >
                Send us a message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="What's this about?"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us more..."
                    className="min-h-[95px]"
                    required
                  />
                </div>

                <Button type="submit" className="w-full theme-transition">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
