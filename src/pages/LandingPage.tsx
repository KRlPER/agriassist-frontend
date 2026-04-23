import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import {
  Leaf,
  ArrowRight,
  Sprout,
  ShoppingBag,
  Bug,
  BookOpen,
  Bot,
  Wheat,
  Globe,
  ChevronRight,
  Shield,
} from "lucide-react";

const features = [
  {
    icon: Bug,
    title: "Disease Detection",
    desc: "Upload a leaf image and get instant AI-powered diagnosis with treatment recommendations.",
    to: "/disease-detection",
    gradient: "from-emerald-500 to-teal-600",
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-400",
  },
  {
    icon: ShoppingBag,
    title: "Smart Marketplace",
    desc: "Buy agricultural products recommended for your specific crop diseases. Direct from sellers.",
    to: "/products",
    gradient: "from-blue-500 to-indigo-600",
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-400",
  },
  {
    icon: BookOpen,
    title: "Learning Center",
    desc: "Access articles, videos, and tutorials on plant diseases, farming techniques, and best practices.",
    to: "/education",
    gradient: "from-cyan-500 to-blue-600",
    iconBg: "bg-cyan-500/10",
    iconColor: "text-cyan-400",
  },
  {
    icon: Bot,
    title: "AI Farm Assistant",
    desc: "Chat with our intelligent assistant about diseases, treatments, products, and farming tips.",
    to: "/chatbot",
    gradient: "from-violet-500 to-purple-600",
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-400",
  },
  {
    icon: Wheat,
    title: "Crop Recommendation",
    desc: "Get personalized crop suggestions based on your soil type, season, and geographical region.",
    to: "/crop-recommendation",
    gradient: "from-amber-500 to-orange-600",
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-400",
  },
  {
    icon: Globe,
    title: "Multilingual Support",
    desc: "Access the entire platform in English, Hindi, and Marathi for maximum accessibility.",
    to: "/disease-detection",
    gradient: "from-rose-500 to-pink-600",
    iconBg: "bg-rose-500/10",
    iconColor: "text-rose-400",
  },
];

const stats = [
  { value: "15+", label: "Diseases Detected" },
  { value: "3", label: "Languages Supported" },
  { value: "15+", label: "Crops Covered" },
  { value: "24/7", label: "AI Assistant" },
];

const LandingPage = () => {
  const { user } = useAuth();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b backdrop-blur-xl bg-background/80">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2 text-primary font-serif text-xl">
            <img src="/AgriAssist_half_logo.png" alt="AgriAssist" className="h-8 max-w-[180px] object-contain" />
          </div>
          <div className="flex gap-2">
            {user ? (
              <Link to="/dashboard">
                <Button className="gap-2">
                  <Sprout className="h-4 w-4" />
                  {t("nav_dashboard")}
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost">{t("nav_login")}</Button>
                </Link>
                <Link to="/register">
                  <Button>Get Started</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-background to-blue-500/5" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        </div>

        <div className="relative container py-24 md:py-36 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 text-sm font-medium mb-8 backdrop-blur-sm border border-emerald-500/20">
            <Sprout className="h-4 w-4" />
            {t("tagline")} — Powered by AI
          </div>

          <h1 className="font-serif text-5xl md:text-7xl leading-tight mb-8">
            Your Complete{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Smart Farming
            </span>{" "}
            Companion
          </h1>

          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Detect plant diseases with AI, get instant treatment advice, buy the right products,
            and learn best farming practices — all in one unified platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/disease-detection">
              <Button size="lg" className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-base px-8">
                <Bug className="h-5 w-5" />
                Detect Disease Now
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/education">
              <Button size="lg" variant="outline" className="gap-2 text-base px-8">
                <BookOpen className="h-5 w-5" />
                Explore Resources
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Stats */}
      <section className="border-y bg-muted/30">
        <div className="container py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container py-20 md:py-28">
        <div className="text-center mb-14">
          <h2 className="font-serif text-3xl md:text-4xl mb-4">
            Everything You Need to{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Farm Smarter
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Six powerful modules working together to transform your farming experience
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Link
              key={i}
              to={f.to}
              className="group"
            >
              <div
                className="h-full p-6 rounded-2xl border bg-card hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/20"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className={`rounded-xl ${f.iconBg} p-3 w-fit mb-5`}>
                  <f.icon className={`h-6 w-6 ${f.iconColor}`} />
                </div>
                <h3 className="font-serif text-xl mb-3 group-hover:text-primary transition-colors">
                  {f.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {f.desc}
                </p>
                <div className="flex items-center text-sm text-primary font-medium gap-1 group-hover:gap-2 transition-all">
                  Explore
                  <ChevronRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t bg-muted/20">
        <div className="container py-20 md:py-28">
          <div className="text-center mb-14">
            <h2 className="font-serif text-3xl md:text-4xl mb-4">
              How It{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Works
              </span>
            </h2>
            <p className="text-muted-foreground text-lg">
              From upload to action in seconds
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-4 max-w-4xl mx-auto">
            {[
              {
                step: "1",
                title: "Upload Image",
                desc: "Take a photo of your plant leaf and upload it",
                emoji: "📸",
              },
              {
                step: "2",
                title: "AI Analysis",
                desc: "Our AI model identifies the disease instantly",
                emoji: "🤖",
              },
              {
                step: "3",
                title: "Get Solutions",
                desc: "Receive treatment info, products & resources",
                emoji: "💡",
              },
              {
                step: "4",
                title: "Take Action",
                desc: "Buy products and apply treatment to save crops",
                emoji: "🌱",
              },
            ].map((item, i) => (
              <div key={i} className="text-center relative">
                <div className="text-4xl mb-4">{item.emoji}</div>
                <div className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-emerald-500/20 text-emerald-400 text-sm font-bold mb-3">
                  {item.step}
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
                {i < 3 && (
                  <div className="hidden md:block absolute top-8 -right-4 text-muted-foreground/30">
                    <ArrowRight className="h-6 w-6" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container py-20">
        <div className="relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-700" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50" />
          <div className="relative py-16 px-8 text-center text-white">
            <Shield className="h-12 w-12 mx-auto mb-6 opacity-80" />
            <h2 className="font-serif text-3xl md:text-4xl mb-4">
              Start Protecting Your Crops Today
            </h2>
            <p className="text-lg opacity-90 max-w-xl mx-auto mb-8">
              Join thousands of farmers using AI-powered disease detection to save their harvest
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/disease-detection">
                <Button
                  size="lg"
                  className="bg-white text-emerald-700 hover:bg-white/90 gap-2 text-base px-8"
                >
                  <Bug className="h-5 w-5" />
                  Try Disease Detection
                </Button>
              </Link>
              <Link to="/register">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 gap-2 text-base px-8"
                >
                  Create Free Account
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card py-10">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-primary font-serif text-lg">
              <img src="/AgriAssist_half_logo.png" alt="AgriAssist" className="h-6 max-w-[140px] opacity-80 object-contain" />
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <Link to="/disease-detection" className="hover:text-primary transition">
                Disease Detection
              </Link>
              <Link to="/products" className="hover:text-primary transition">
                Products
              </Link>
              <Link to="/education" className="hover:text-primary transition">
                Education
              </Link>
              <Link to="/chatbot" className="hover:text-primary transition">
                Chatbot
              </Link>
              <Link to="/crop-recommendation" className="hover:text-primary transition">
                Crop Guide
              </Link>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} AgriAssist
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
