import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Leaf, ArrowRight, Sprout, ShoppingBag, Users } from "lucide-react";

const LandingPage = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/10" />
        <nav className="relative container flex items-center justify-between py-4">
          <div className="flex items-center gap-2 text-primary font-serif text-xl">
            <Leaf className="h-6 w-6" />
            AgriAssist
          </div>
          <div className="flex gap-2">
            {user ? (
              <Link to="/dashboard">
                <Button>Dashboard</Button>
              </Link>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost">Login</Button>
                </Link>
                <Link to="/register">
                  <Button>Get Started</Button>
                </Link>
              </>
            )}
          </div>
        </nav>

        <div className="relative container py-20 md:py-32 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Sprout className="h-4 w-4" />
            Farm to Table, Simplified
          </div>
          <h1 className="font-serif text-4xl md:text-6xl leading-tight mb-6">
            Connecting <span className="text-primary">Farmers</span> with{" "}
            <span className="text-accent-foreground">Buyers</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            A trusted marketplace for fresh agricultural produce. Farmers list their harvest, buyers shop directly — no middlemen.
          </p>
          <div className="flex gap-3 justify-center">
            <Link to="/register">
              <Button size="lg" className="gap-2">
                Join Now <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/products">
              <Button size="lg" variant="outline">
                Browse Products
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Features */}
      <section className="container py-20">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              icon: Sprout,
              title: "For Farmers",
              desc: "List your produce, manage inventory, and reach buyers directly from your dashboard.",
            },
            {
              icon: ShoppingBag,
              title: "For Buyers",
              desc: "Browse fresh products, add to cart, and place orders with a seamless checkout experience.",
            },
            {
              icon: Users,
              title: "Direct Connection",
              desc: "No middlemen. Fair prices for farmers, fresh produce for buyers. Everyone wins.",
            },
          ].map((f, i) => (
            <div
              key={i}
              className="p-6 rounded-xl border bg-card hover:shadow-lg transition-shadow animate-fade-in"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="rounded-full bg-primary/10 p-3 w-fit mb-4">
                <f.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-serif text-xl mb-2">{f.title}</h3>
              <p className="text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card py-8">
        <div className="container text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} AgriAssist. Empowering farmers, connecting buyers.
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
