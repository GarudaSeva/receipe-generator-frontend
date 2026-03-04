import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChefHat, Sparkles, ShieldCheck, Target, Search, ArrowRight, Star } from "lucide-react";
import { motion } from "framer-motion";
import Footer from "@/components/Footer";

const features = [
  { icon: Sparkles, title: "Personalized Recipes", desc: "AI generates meals based on your ingredients." },
  { icon: ShieldCheck, title: "Allergy Safe Cooking", desc: "Avoid ingredients you're allergic to." },
  { icon: Target, title: "Diet Goal Matching", desc: "Supports vegan, vegetarian, high protein, weight loss." },
  { icon: Search, title: "Smart Ingredient Matching", desc: "Find recipes using what you already have." },
];

const steps = [
  { num: "01", title: "Enter your ingredients", desc: "Tell us what's in your kitchen." },
  { num: "02", title: "Choose preferences", desc: "Set diet goals and cuisine preferences." },
  { num: "03", title: "Get personalized recipes", desc: "AI generates recipes just for you." },
];

const testimonials = [
  { name: "Priya S.", text: "SmartRecipe AI transformed my meal planning. I never run out of ideas!", rating: 5 },
  { name: "Marcus D.", text: "The allergy detection is a lifesaver. Finally, safe cooking without stress.", rating: 5 },
  { name: "Sarah L.", text: "Love how it matches my diet goals. Lost 10 lbs using its meal suggestions!", rating: 5 },
];

const fadeUp = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5 } };

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden gradient-hero">
        <div className="container mx-auto px-4 py-20 md:py-28">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <motion.div {...fadeUp}>
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-6">
                <Sparkles className="h-4 w-4" /> Powered by AI
              </div>
              <h1 className="font-display text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">
                Discover Personalized Recipes with{" "}
                <span className="text-gradient-warm">AI</span>
              </h1>
              <p className="mt-4 text-lg text-muted-foreground max-w-lg">
                Turn your ingredients into delicious meals tailored to your diet, allergies, and taste preferences.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/signup">
                  <Button size="lg" className="gradient-warm text-primary-foreground border-0 text-base px-8">
                    Get Started <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/generate">
                  <Button size="lg" variant="outline" className="text-base px-8">
                    Generate Recipe
                  </Button>
                </Link>
              </div>
            </motion.div>
            <motion.div {...fadeUp} transition={{ delay: 0.2, duration: 0.5 }}>
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl gradient-warm opacity-20 blur-2xl" />
                <img
                  src="/images/hero-food.jpg"
                  alt="Delicious food spread with fresh ingredients"
                  className="relative rounded-2xl shadow-2xl"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div {...fadeUp} className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold md:text-4xl">Why SmartRecipe AI?</h2>
            <p className="mt-3 text-muted-foreground">Intelligent cooking, personalized for you.</p>
          </motion.div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <motion.div key={f.title} {...fadeUp} transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card rounded-xl p-6 text-center transition-all hover:shadow-xl hover:-translate-y-1"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl gradient-warm">
                  <f.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-display text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div {...fadeUp} className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold md:text-4xl">How It Works</h2>
            <p className="mt-3 text-muted-foreground">Three simple steps to your perfect meal.</p>
          </motion.div>
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <motion.div key={s.num} {...fadeUp} transition={{ delay: i * 0.15, duration: 0.5 }}
                className="relative glass-card rounded-xl p-8 text-center"
              >
                <span className="font-display text-5xl font-extrabold text-gradient-warm">{s.num}</span>
                <h3 className="mt-4 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Healthy Lifestyle */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <motion.div {...fadeUp}>
              <div className="grid grid-cols-2 gap-4">
                <img src="/images/healthy-bowl.jpg" alt="Healthy meal bowl" className="rounded-xl shadow-lg" />
                <img src="/images/fresh-salad.jpg" alt="Fresh salad" className="rounded-xl shadow-lg mt-8" />
              </div>
            </motion.div>
            <motion.div {...fadeUp} transition={{ delay: 0.2, duration: 0.5 }}>
              <h2 className="font-display text-3xl font-bold md:text-4xl">Eat Healthy, Live Better</h2>
              <p className="mt-4 text-muted-foreground">
                Our AI considers your nutritional goals and creates balanced, delicious meals that help you achieve your health objectives.
              </p>
              <Link to="/signup">
                <Button className="mt-6 gradient-warm text-primary-foreground border-0">
                  Start Your Journey <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div {...fadeUp} className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold md:text-4xl">What Our Users Say</h2>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} {...fadeUp} transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card rounded-xl p-6"
              >
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground italic">"{t.text}"</p>
                <p className="mt-4 font-display font-semibold text-sm">{t.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
