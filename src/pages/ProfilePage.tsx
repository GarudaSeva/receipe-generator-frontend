import { useAppStore } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { User, ChefHat, ShieldCheck, Heart, Utensils } from "lucide-react";

export default function ProfilePage() {
  const { user, recommendedRecipes, searchHistory } = useAppStore();

  const sections = [
    { icon: Utensils, title: "Diet Type", items: [user.dietType] },
    { icon: ShieldCheck, title: "Allergies", items: user.allergies },
    { icon: ChefHat, title: "Cuisine Preferences", items: user.cuisinePreferences },
    { icon: Heart, title: "Favorite Ingredients", items: user.favoriteIngredients },
    { icon: Heart, title: "Favorite Vegetables", items: user.favoriteVegetables },
    { icon: Heart, title: "Favorite Dishes", items: user.favoriteDishes },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Profile Header */}
        <div className="glass-card rounded-2xl p-8 mb-8 text-center">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full gradient-warm">
            <User className="h-10 w-10 text-primary-foreground" />
          </div>
          <h1 className="font-display text-2xl font-bold">{user.name}</h1>
          <p className="text-muted-foreground">{user.email}</p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {user.dietGoals.map((g) => (
              <Badge key={g} className="gradient-warm text-primary-foreground border-0">{g}</Badge>
            ))}
          </div>
        </div>

        {/* Preferences Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-8">
          {sections.map((s) => (
            <div key={s.title} className="glass-card rounded-xl p-5">
              <h3 className="font-display font-semibold flex items-center gap-2 mb-3">
                <s.icon className="h-4 w-4 text-primary" /> {s.title}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {s.items.length > 0 ? s.items.map((item) => (
                  <Badge key={item} variant="secondary">{item}</Badge>
                )) : <span className="text-sm text-muted-foreground">Not set</span>}
              </div>
            </div>
          ))}
        </div>

        {/* Recommended Dishes */}
        <div className="glass-card rounded-xl p-5 mb-8">
          <h3 className="font-display font-semibold mb-3">Recommended Dishes</h3>
          <div className="flex flex-wrap gap-1.5">
            {recommendedRecipes.slice(0, 6).map((r) => (
              <Badge key={r.id} variant="outline">{r.name}</Badge>
            ))}
          </div>
        </div>

        {/* Search History */}
        {searchHistory.length > 0 && (
          <div className="glass-card rounded-xl p-5">
            <h3 className="font-display font-semibold mb-3">Previously Generated Recipes</h3>
            {searchHistory.map((batch, i) => (
              <div key={i} className="mb-3 last:mb-0">
                <p className="text-xs text-muted-foreground mb-1">Generation {i + 1}</p>
                <div className="flex flex-wrap gap-1.5">
                  {batch.map((r) => (
                    <Badge key={r.id} variant="secondary">{r.name}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
