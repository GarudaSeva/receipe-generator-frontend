import { useParams, useNavigate } from "react-router-dom";
import { useAppStore } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { 
  Heart, 
  ArrowLeft, 
  Zap, 
  Activity, 
  ClipboardList, 
  Flame, 
  Clock,
  CheckCircle2,
  ChevronRight,
  Info,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

const SIDEBAR_NAV = [
  { id: "ingredients", label: "Ingredients", icon: ClipboardList },
  { id: "process", label: "Preparation Process", icon: Zap },
  { id: "nutrition", label: "Nutritional Values", icon: Activity },
  { id: "benefits", label: "Health Benefits", icon: Heart },
  { id: "tips", label: "Pro Chef Tips", icon: Sparkles },
  { id: "pairing", label: "Perfect Pairing", icon: Info },
];

export default function RecipeDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { favorites, recommendedRecipes, generatedRecipes, searchHistory, toggleFavorite, isFavorite } = useAppStore();
  const [activeSection, setActiveSection] = useState("ingredients");

  // Find recipe in store
  const findRecipe = () => {
    const allSearchRecipes = searchHistory.flat();
    const allRecipes = [...favorites, ...recommendedRecipes, ...generatedRecipes, ...allSearchRecipes];
    return allRecipes.find((r) => r.id === id);
  };

  const recipe = findRecipe();
  const fav = recipe ? isFavorite(recipe.id) : false;

  useEffect(() => {
    const handleScroll = () => {
      const sections = SIDEBAR_NAV.map(nav => document.getElementById(nav.id));
      const scrollPosition = window.scrollY + 150;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(SIDEBAR_NAV[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 120,
        behavior: "smooth"
      });
    }
  };

  if (!recipe) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Recipe not found</h2>
        <Button onClick={() => navigate(-1)}>Go Back</Button>
      </div>
    );
  }

  // Validation for incomplete data
  const isIncomplete = !recipe.ingredients || recipe.ingredients.length === 0 || !recipe.process || recipe.process.length === 0;

  if (isIncomplete) {
    return (
      <div className="container mx-auto px-4 py-20 text-center max-w-lg">
        <div className="glass-card rounded-[2rem] p-10 border-2 border-dashed border-red-200 bg-red-50/10">
          <div className="h-16 w-16 bg-red-100 rounded-2xl flex items-center justify-center text-red-600 mx-auto mb-6">
            <Info className="h-8 w-8" />
          </div>
          <h2 className="font-display text-2xl font-bold mb-2">Recipe Details Incomplete</h2>
          <p className="text-muted-foreground mb-8">
            We couldn't generate the full details for "{recipe.name}". Please try generating it again or try a different recipe.
          </p>
          <Button onClick={() => navigate(-1)} className="gradient-warm border-0 w-full rounded-2xl h-12">
            <ArrowLeft className="mr-2 h-4 w-4" /> Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sticky Sidebar */}
          <aside className="lg:w-72 shrink-0">
            <div className="lg:sticky lg:top-24 space-y-6">
              <Button 
                variant="ghost" 
                onClick={() => navigate(-1)} 
                className="w-full justify-start hover:bg-primary/10 rounded-2xl h-12"
              >
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
              </Button>

              <div className="glass-card rounded-3xl p-5 border border-border/40 shadow-xl overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-1 gradient-warm opacity-70" />
                <p className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground/60 mb-4 px-2">Navigation</p>
                <nav className="space-y-1.5">
                  {SIDEBAR_NAV.map((nav) => (
                    <button
                      key={nav.id}
                      onClick={() => scrollToSection(nav.id)}
                      className={cn(
                        "w-full flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-bold transition-all duration-300",
                        activeSection === nav.id
                          ? "bg-primary/10 text-primary shadow-sm"
                          : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <nav.icon className="h-4 w-4 shrink-0" />
                        {nav.label}
                      </div>
                      <ChevronRight className={cn("h-3 w-3 transition-transform", activeSection === nav.id ? "translate-x-1" : "opacity-30")} />
                    </button>
                  ))}
                </nav>
              </div>

              {/* Quick Recipe Info Card */}
              <div className="glass-card rounded-3xl p-6 border border-border/40 shadow-lg bg-primary/5">
                <h4 className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest mb-4">
                  <Info className="h-4 w-4" /> Quick Info
                </h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground font-medium">Prep Time</span>
                    <span className="text-xs font-bold flex items-center gap-1">
                      <Clock className="h-3 w-3 text-blue-500" /> {recipe.prepTime || "15 min"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground font-medium">Cook Time</span>
                    <span className="text-xs font-bold flex items-center gap-1">
                      <Clock className="h-3 w-3 text-orange-500" /> {recipe.cookTime || "25 min"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground font-medium">Difficulty</span>
                    <Badge variant="outline" className={cn(
                      "text-[10px] h-5 border-0",
                      recipe.difficulty === "Easy" ? "bg-green-100 text-green-700" : 
                      recipe.difficulty === "Hard" ? "bg-red-100 text-red-700" : "bg-orange-100 text-orange-700"
                    )}>
                      {recipe.difficulty || "Medium"}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground font-medium">Servings</span>
                    <span className="text-xs font-bold">{recipe.servings || "2 people"}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground font-medium">Calories</span>
                    <span className="text-xs font-bold flex items-center gap-1">
                      <Flame className="h-3 w-3 text-orange-500" /> {recipe.calories || "320"} kcal
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground font-medium">Cuisine</span>
                    <Badge className="gradient-warm border-0 text-[10px] h-5">{recipe.cuisine}</Badge>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 min-w-0">
            <div className="glass-card rounded-[2.5rem] overflow-hidden border border-border/40 shadow-2xl bg-background/50 backdrop-blur-sm">
              {/* Cover Image/Header */}
              <div className="relative h-72 md:h-96 w-full overflow-hidden">
                {recipe.image ? (
                  <img 
                    src={recipe.image} 
                    alt={recipe.name} 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full gradient-warm flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px]" />
                    <Flame className="h-32 w-32 text-primary-foreground/10 relative z-10" />
                    <div className="absolute -bottom-20 -right-20 h-80 w-80 bg-white/10 rounded-full blur-3xl" />
                  </div>
                )}
                <div className="absolute top-6 right-6">
                  <button
                    onClick={() => toggleFavorite(recipe)}
                    className="rounded-full bg-white/20 backdrop-blur-xl p-4 transition-all hover:scale-110 border border-white/30 shadow-2xl group"
                  >
                    <Heart className={cn("h-7 w-7 transition-all", fav ? "fill-primary text-primary scale-110" : "text-white group-hover:text-primary")} />
                  </button>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-10 bg-gradient-to-t from-black/90 via-black/50 to-transparent text-white">
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge className="gradient-warm border-0 px-3 py-1">{recipe.cuisine}</Badge>
                    <Badge variant="outline" className="bg-white/10 backdrop-blur-md text-white border-white/20 px-3 py-1">
                      {recipe.dietType}
                    </Badge>
                  </div>
                  <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight">{recipe.name}</h1>
                </div>
              </div>

              <div className="p-8 md:p-12 space-y-20">
                {/* Ingredients Section */}
                <section id="ingredients" className="scroll-mt-32">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shrink-0">
                      <ClipboardList className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-2xl md:text-3xl">Ingredients</h3>
                      <p className="text-sm text-muted-foreground mt-1">Everything you'll need for this dish</p>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {recipe.ingredients.map((ing, i) => (
                      <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-muted/30 border border-border/20 transition-colors hover:bg-muted/50">
                        <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary border border-primary/30 shrink-0">
                          <CheckCircle2 className="h-3 w-3" />
                        </div>
                        <span className="text-sm font-medium text-foreground/80">{ing}</span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Process Section */}
                <section id="process" className="scroll-mt-32">
                  <div className="flex items-center gap-4 mb-10">
                    <div className="h-12 w-12 rounded-2xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 border border-orange-200/50 shrink-0">
                      <Zap className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-2xl md:text-3xl">Preparation Process</h3>
                      <p className="text-sm text-muted-foreground mt-1">Step-by-step cooking instructions</p>
                    </div>
                  </div>
                  <div className="space-y-8 relative">
                    <div className="absolute left-6 top-8 bottom-8 w-[2px] bg-gradient-to-b from-primary/30 via-primary/10 to-transparent hidden md:block" />
                    {recipe.process ? recipe.process.map((step, i) => (
                      <div key={i} className="flex gap-6 group relative">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-background border-2 border-primary/20 text-sm font-bold text-primary group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 z-10 shadow-sm shadow-primary/10">
                          {i + 1}
                        </div>
                        <div className="p-6 rounded-3xl bg-muted/20 border border-border/10 group-hover:bg-muted/40 transition-colors flex-1">
                          <p className="text-base leading-relaxed text-foreground/80">{step}</p>
                        </div>
                      </div>
                    )) : (
                        <div className="p-10 text-center border-2 border-dashed border-border/50 rounded-[2rem]">
                          <p className="text-muted-foreground italic">No process information available.</p>
                        </div>
                    )}
                  </div>
                </section>

                {/* Nutrition & Health Bottom Section */}
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Nutrition */}
                  <section id="nutrition" className="scroll-mt-32 h-full">
                    <div className="h-full rounded-[2rem] bg-secondary/20 border border-border/40 p-8 hover:bg-secondary/30 transition-colors">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="h-10 w-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                          <Activity className="h-5 w-5" />
                        </div>
                        <h4 className="font-display font-bold text-xl">Nutritional Values</h4>
                      </div>
                      <p className="text-sm text-foreground/70 leading-relaxed italic whitespace-pre-line">
                        {recipe.nutrition || "Information about calories, protein, and other nutrients will appear here."}
                      </p>
                    </div>
                  </section>

                  {/* Benefits */}
                  <section id="benefits" className="scroll-mt-32 h-full">
                    <div className="h-full rounded-[2rem] bg-orange-500/5 border border-orange-500/20 p-8 hover:bg-orange-500/10 transition-colors gradient-warm-subtle">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                          <Heart className="h-5 w-5" />
                        </div>
                        <h4 className="font-display font-bold text-xl">Health Benefits</h4>
                      </div>
                      <div className="space-y-4">
                        <p className="text-sm text-foreground/80 leading-relaxed">
                          {recipe.benefits || "Special health benefits and body parts this dish is good for."}
                        </p>
                        <div className="flex flex-wrap gap-2">
                           <Badge variant="outline" className="bg-white/50 dark:bg-black/50 border-primary/20 text-[10px] uppercase tracking-tighter">Heart Healthy</Badge>
                           <Badge variant="outline" className="bg-white/50 dark:bg-black/50 border-primary/20 text-[10px] uppercase tracking-tighter">Energy Boost</Badge>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>

                {/* Pro Tips Section */}
                <section id="tips" className="scroll-mt-32">
                  <div className="rounded-[2rem] bg-primary/5 border border-primary/10 p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                        <Sparkles className="h-5 w-5" />
                      </div>
                      <h4 className="font-display font-bold text-xl">Pro Chef Tips</h4>
                    </div>
                    <div className="space-y-4">
                      {recipe.tips && recipe.tips.length > 0 ? recipe.tips.map((tip, i) => (
                        <div key={i} className="flex gap-4 p-4 rounded-2xl bg-white/40 dark:bg-black/40 border border-primary/5">
                          <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 text-xs font-bold italic">
                            Tip
                          </div>
                          <p className="text-sm text-foreground/80 leading-relaxed italic">
                            {tip}
                          </p>
                        </div>
                      )) : (
                        <p className="text-muted-foreground italic text-sm">No specific pro tips available for this recipe.</p>
                    )}
                    </div>
                  </div>
                </section>

                {/* Perfect Pairing Section */}
                <section id="pairing" className="scroll-mt-32">
                  <div className="rounded-[2rem] bg-indigo-500/5 border border-indigo-500/10 p-8 hover:bg-indigo-500/10 transition-all">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="h-10 w-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500">
                        <Info className="h-5 w-5" />
                      </div>
                      <h4 className="font-display font-bold text-xl">Perfect Pairings</h4>
                    </div>
                    <div className="p-6 rounded-2xl bg-white/40 dark:bg-black/40 border border-indigo-500/5">
                      <p className="text-base text-foreground/80 leading-relaxed italic">
                        {recipe.pairing || "This dish pairs exceptionally well with a side of steamed seasonal vegetables or a light, crisp salad."}
                      </p>
                    </div>
                  </div>
                </section>

                <div className="pt-10 border-t border-border/50 flex flex-col items-center gap-4">
                  <Flame className="h-8 w-8 text-primary/20" />
                  <p className="text-[10px] text-muted-foreground font-mono tracking-widest text-center">
                    GENERATED BY GEMINI AI • ID: {recipe.id} • ALL RIGHTS PROTECTED
                  </p>
                </div>
              </div>
            </div>
          </main>
        </div>
      </motion.div>
    </div>
  );
}
