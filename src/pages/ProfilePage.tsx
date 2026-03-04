import { useState } from "react";
import { useAppStore } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { User, ChefHat, ShieldCheck, Heart, Utensils, History, Star, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "overview", label: "Overview", icon: User },
  { id: "diet", label: "Diet & Goals", icon: Utensils },
  { id: "allergies", label: "Allergies", icon: ShieldCheck },
  { id: "cuisines", label: "Cuisines", icon: ChefHat },
  { id: "favorites", label: "Favorite Foods", icon: Heart },
  { id: "recommended", label: "Recommended", icon: Star },
  { id: "history", label: "Search History", icon: History },
] as const;

type SectionId = typeof SECTIONS[number]["id"];

export default function ProfilePage() {
  const { user, recommendedRecipes, searchHistory } = useAppStore();
  const [active, setActive] = useState<SectionId>("overview");

  const renderContent = () => {
    switch (active) {
      case "overview":
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-5">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full gradient-warm">
                <User className="h-10 w-10 text-primary-foreground" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold">{user.name}</h2>
                <p className="text-muted-foreground">{user.email}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {user.dietGoals.map((g) => (
                    <Badge key={g} className="gradient-warm text-primary-foreground border-0">{g}</Badge>
                  ))}
                </div>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard label="Diet Type" value={user.dietType || "Not set"} />
              <InfoCard label="Allergies" value={user.allergies.length > 0 ? user.allergies.join(", ") : "None"} />
              <InfoCard label="Cuisines" value={user.cuisinePreferences.length > 0 ? user.cuisinePreferences.join(", ") : "Not set"} />
              <InfoCard label="Favorite Dishes" value={user.favoriteDishes.length > 0 ? user.favoriteDishes.join(", ") : "Not set"} />
            </div>
          </div>
        );
      case "diet":
        return (
          <div className="space-y-5">
            <SectionHeader title="Diet Goals" />
            <TagList items={user.dietGoals} />
            <SectionHeader title="Diet Type" />
            <p className="text-foreground font-medium">{user.dietType || "Not set"}</p>
          </div>
        );
      case "allergies":
        return (
          <div className="space-y-5">
            <SectionHeader title="Your Allergies" />
            {user.allergies.length > 0 ? <TagList items={user.allergies} variant="destructive" /> : <p className="text-muted-foreground">No allergies specified.</p>}
          </div>
        );
      case "cuisines":
        return (
          <div className="space-y-5">
            <SectionHeader title="Cuisine Preferences" />
            <TagList items={user.cuisinePreferences} />
          </div>
        );
      case "favorites":
        return (
          <div className="space-y-5">
            <SectionHeader title="Favorite Ingredients" />
            <TagList items={user.favoriteIngredients} />
            <SectionHeader title="Favorite Vegetables" />
            <TagList items={user.favoriteVegetables} />
            <SectionHeader title="Favorite Dishes" />
            <TagList items={user.favoriteDishes} />
          </div>
        );
      case "recommended":
        return (
          <div className="space-y-4">
            <SectionHeader title="Recommended Dishes" />
            <div className="flex flex-wrap gap-2">
              {recommendedRecipes.slice(0, 8).map((r) => (
                <Badge key={r.id} variant="outline" className="text-sm py-1 px-3">{r.name}</Badge>
              ))}
            </div>
          </div>
        );
      case "history":
        return (
          <div className="space-y-4">
            <SectionHeader title="Previously Generated Recipes" />
            {searchHistory.length > 0 ? searchHistory.map((batch, i) => (
              <div key={i} className="glass-card rounded-xl p-4">
                <p className="text-xs text-muted-foreground mb-2">Generation {i + 1}</p>
                <div className="flex flex-wrap gap-1.5">
                  {batch.map((r) => (
                    <Badge key={r.id} variant="secondary">{r.name}</Badge>
                  ))}
                </div>
              </div>
            )) : <p className="text-muted-foreground">No search history yet.</p>}
          </div>
        );
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar */}
        <motion.aside
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="md:w-64 shrink-0"
        >
          <div className="glass-card rounded-2xl p-4 sticky top-24">
            <div className="flex items-center gap-3 mb-5 px-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full gradient-warm">
                <User className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="min-w-0">
                <p className="font-display font-semibold truncate">{user.name}</p>
                <p className="text-xs text-muted-foreground truncate">{user.email}</p>
              </div>
            </div>
            <nav className="space-y-1">
              {SECTIONS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActive(s.id)}
                  className={cn(
                    "w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                    active === s.id
                      ? "gradient-warm text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <s.icon className="h-4 w-4 shrink-0" />
                  {s.label}
                </button>
              ))}
            </nav>
          </div>
        </motion.aside>

        {/* Content */}
        <main className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="glass-card rounded-2xl p-6 md:p-8"
            >
              <h1 className="font-display text-xl font-bold mb-6 flex items-center gap-2">
                {SECTIONS.find((s) => s.id === active)?.icon && (() => {
                  const Icon = SECTIONS.find((s) => s.id === active)!.icon;
                  return <Icon className="h-5 w-5 text-primary" />;
                })()}
                {SECTIONS.find((s) => s.id === active)?.label}
              </h1>
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return <h3 className="font-display font-semibold text-lg">{title}</h3>;
}

function TagList({ items, variant = "secondary" }: { items: string[]; variant?: "secondary" | "destructive" }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.length > 0 ? items.map((item) => (
        <Badge key={item} variant={variant} className="text-sm py-1 px-3">{item}</Badge>
      )) : <span className="text-sm text-muted-foreground">Not set</span>}
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-card/50 p-4">
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <p className="font-medium text-sm">{value}</p>
    </div>
  );
}
