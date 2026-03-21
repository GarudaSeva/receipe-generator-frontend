import { useState } from "react";
import { useAppStore } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, 
  ChefHat, 
  ShieldCheck, 
  Heart, 
  Utensils, 
  Star, 
  ClipboardCheck,
  X,
  ArrowRight,
  Loader2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import TagInput from "@/components/TagInput";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const SECTIONS = [
  { id: "overview", label: "Overview", icon: User },
  { id: "diet", label: "Diet & Goals", icon: Utensils },
  { id: "allergies", label: "Allergies", icon: ShieldCheck },
  { id: "cuisines", label: "Cuisines", icon: ChefHat },
  { id: "favorites", label: "Favorite Foods", icon: Heart },
  { id: "recommended", label: "Recommended", icon: Star },
] as const;

type SectionId = typeof SECTIONS[number]["id"];

export default function ProfilePage() {
  const { user, recommendedRecipes, updateProfile } = useAppStore();
  const [active, setActive] = useState<SectionId>("overview");
  const [showSurvey, setShowSurvey] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Survey states
  const [surveyData, setSurveyData] = useState({
    dietType: user.dietType,
    dietGoals: user.dietGoals,
    cuisinePreferences: user.cuisinePreferences,
    allergies: user.allergies,
    favoriteIngredients: user.favoriteIngredients,
    favoriteVegetables: user.favoriteVegetables,
    favoriteDishes: user.favoriteDishes,
  });

  const handleSurveySubmit = async () => {
    setLoading(true);
    try {
      await updateProfile(surveyData);
      setShowSurvey(false);
    } finally {
      setLoading(false);
    }
  };

  const renderContent = () => {
    switch (active) {
      case "overview":
        return (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-5">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl gradient-warm shadow-lg shadow-orange-500/20">
                  <User className="h-10 w-10 text-primary-foreground" />
                </div>
                <div>
                  <h2 className="font-display text-3xl font-bold">{user.name}</h2>
                  <p className="text-muted-foreground">{user.email}</p>
                </div>
              </div>
              <Dialog open={showSurvey} onOpenChange={setShowSurvey}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="rounded-full border-primary/20 hover:border-primary/50">
                    <ClipboardCheck className="h-4 w-4 mr-2 text-primary" /> Retake Survey
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="font-display text-2xl font-bold">Personalize your experience</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-5 py-4">
                    <div>
                      <Label>Diet Type</Label>
                      <Input 
                        value={surveyData.dietType} 
                        onChange={(e) => setSurveyData({...surveyData, dietType: e.target.value})} 
                        placeholder="e.g. Vegetarian, Non-Veg, Keto" 
                        className="mt-1"
                      />
                    </div>
                    <TagInput label="Diet Goals" tags={surveyData.dietGoals} onChange={(tags) => setSurveyData({...surveyData, dietGoals: tags})} placeholder="e.g. Muscle gain, Weight loss" />
                    <TagInput label="Cuisine Preferences" tags={surveyData.cuisinePreferences} onChange={(tags) => setSurveyData({...surveyData, cuisinePreferences: tags})} placeholder="e.g. Indian, Chinese" />
                    <TagInput label="Allergies" tags={surveyData.allergies} onChange={(tags) => setSurveyData({...surveyData, allergies: tags})} placeholder="e.g. Peanuts, Seafood" />
                    <TagInput label="Favorite Ingredients" tags={surveyData.favoriteIngredients} onChange={(tags) => setSurveyData({...surveyData, favoriteIngredients: tags})} placeholder="e.g. Chicken, Paneer" />
                    <TagInput label="Favorite Vegetables" tags={surveyData.favoriteVegetables} onChange={(tags) => setSurveyData({...surveyData, favoriteVegetables: tags})} placeholder="e.g. Broccoli, Spinach" />
                    <TagInput label="Favorite Dishes" tags={surveyData.favoriteDishes} onChange={(tags) => setSurveyData({...surveyData, favoriteDishes: tags})} placeholder="e.g. Pizza, Pasta" />
                    <div className="pt-4 flex gap-3">
                      <Button variant="outline" onClick={() => setShowSurvey(false)} className="flex-1">Cancel</Button>
                       <Button onClick={handleSurveySubmit} disabled={loading} className="flex-1 gradient-warm text-primary-foreground border-0">
                        {loading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Updating...
                          </>
                        ) : (
                          <>
                            Update Preferences <ArrowRight className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <InfoCard label="Diet Type" value={user.dietType || "Not set"} />
              <InfoCard label="Allergies" value={user.allergies.length > 0 ? user.allergies.join(", ") : "None"} />
              <InfoCard label="Cuisine Preferences" value={user.cuisinePreferences.length > 0 ? user.cuisinePreferences.join(", ") : "Not set"} />
              <InfoCard label="Favorite Dishes" value={user.favoriteDishes.length > 0 ? user.favoriteDishes.join(", ") : "Not set"} />
            </div>
          </div>
        );
      case "diet":
        return (
          <div className="space-y-6">
            <SectionHeader title="Diet Goals" />
            <TagList items={user.dietGoals} />
            <SectionHeader title="Diet Type" />
            <p className="text-foreground font-medium text-lg">{user.dietType || "Not set"}</p>
          </div>
        );
      case "allergies":
        return (
          <div className="space-y-6">
            <SectionHeader title="Your Allergies" />
            {user.allergies.length > 0 ? <TagList items={user.allergies} variant="destructive" /> : <p className="text-muted-foreground italic">No allergies specified.</p>}
          </div>
        );
      case "cuisines":
        return (
          <div className="space-y-6">
            <SectionHeader title="Cuisine Preferences" />
            <TagList items={user.cuisinePreferences} />
          </div>
        );
      case "favorites":
        return (
          <div className="space-y-8">
            <div className="space-y-4">
              <SectionHeader title="Favorite Ingredients" />
              <TagList items={user.favoriteIngredients} />
            </div>
            <div className="space-y-4">
              <SectionHeader title="Favorite Vegetables" />
              <TagList items={user.favoriteVegetables} />
            </div>
            <div className="space-y-4">
              <SectionHeader title="Favorite Dishes" />
              <TagList items={user.favoriteDishes} />
            </div>
          </div>
        );
      case "recommended":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <SectionHeader title="Recommended Dishes" />
              <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-widest px-2">AI Personalized</Badge>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {recommendedRecipes.length > 0 ? recommendedRecipes.slice(0, 10).map((r) => (
                <Badge key={r.id} variant="secondary" className="text-sm py-1.5 px-4 rounded-full bg-secondary/30 border border-border/50">
                  {r.name}
                </Badge>
              )) : (
                <p className="text-muted-foreground italic">Redo the survey to get new recommendations.</p>
              )}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <motion.aside
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="md:w-72 shrink-0"
        >
          <div className="glass-card rounded-3xl p-5 sticky top-24 border border-border/40 shadow-xl overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 gradient-warm opacity-70" />
            <div className="flex items-center gap-4 mb-8 px-2 py-4 border-b border-border/50">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl gradient-warm shadow-md">
                <User className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="min-w-0">
                <p className="font-display font-bold text-lg truncate">{user.name}</p>
                <p className="text-xs text-muted-foreground truncate font-medium">{user.email}</p>
              </div>
            </div>
            <nav className="space-y-1.5">
              {SECTIONS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActive(s.id)}
                  className={cn(
                    "w-full flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition-all duration-300",
                    active === s.id
                      ? "gradient-warm text-primary-foreground shadow-lg shadow-orange-500/20 translate-x-1"
                      : "text-muted-foreground hover:bg-muted/50 hover:text-foreground hover:translate-x-0.5"
                  )}
                >
                  <s.icon className={cn("h-4 w-4 shrink-0", active === s.id ? "" : "text-primary/60")} />
                  {s.label}
                </button>
              ))}
            </nav>
            
            <div className="mt-8">
               <Button 
                onClick={() => setShowSurvey(true)}
                variant="ghost" 
                className="w-full flex items-center justify-center gap-2 rounded-2xl py-6 border-dashed border-2 border-border/50 hover:border-primary/50 hover:bg-primary/5 text-primary text-xs font-bold uppercase tracking-widest"
              >
                <ClipboardCheck className="h-4 w-4" /> Retake Survey
              </Button>
            </div>
          </div>
        </motion.aside>

        {/* Content */}
        <main className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="glass-card rounded-3xl p-8 border border-border/40 shadow-2xl relative overflow-hidden"
            >
              <h1 className="font-display text-2xl font-bold flex items-center gap-3 mb-10">
                {SECTIONS.find((s) => s.id === active)?.icon && (() => {
                  const Icon = SECTIONS.find((s) => s.id === active)!.icon;
                  return <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20">
                    <Icon className="h-5 w-5" />
                  </div>;
                })()}
                {SECTIONS.find((s) => s.id === active)?.label}
              </h1>
              
              <div className="relative z-10">
                {renderContent()}
              </div>
              
              <div className="absolute -bottom-12 -right-12 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return <h3 className="font-display font-bold text-lg mb-4 text-foreground/90">{title}</h3>;
}

function TagList({ items, variant = "secondary" }: { items: string[]; variant?: "secondary" | "destructive" }) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {items.length > 0 ? items.map((item) => (
        <Badge 
          key={item} 
          variant={variant} 
          className={cn(
            "text-sm py-1.5 px-4 rounded-full border border-border/50",
            variant === "secondary" ? "bg-secondary/40 text-secondary-foreground" : "bg-destructive/10 text-destructive border-destructive/20"
          )}
        >
          {item}
        </Badge>
      )) : <span className="text-sm text-muted-foreground italic bg-muted/30 px-3 py-1.5 rounded-lg border border-border/20">Not set</span>}
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border/40 bg-card/30 p-5 transition-all hover:bg-card/50 hover:shadow-md">
      <p className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground/60 mb-2">{label}</p>
      <p className="font-bold text-sm text-foreground/90">{value}</p>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-bold text-foreground mb-1.5">{children}</p>;
}
