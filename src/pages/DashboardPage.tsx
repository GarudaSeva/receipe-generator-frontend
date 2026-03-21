import { useAppStore } from "@/lib/store";
import RecipeCard from "@/components/RecipeCard";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { User, Heart, ChefHat, History } from "lucide-react";

export default function DashboardPage() {
  const { user, recommendedRecipes, searchHistory } = useAppStore();

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* User Profile Card */}
        <div className="glass-card rounded-2xl p-6 mb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full gradient-warm">
              <User className="h-8 w-8 text-primary-foreground" />
            </div>
            <div className="flex-1">
              <h1 className="font-display text-2xl font-bold">{user.name}</h1>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge className="gradient-warm text-primary-foreground border-0">{user.dietType}</Badge>
                {user.allergies.map((a) => (
                  <Badge key={a} variant="outline" className="text-destructive border-destructive/30">{a}</Badge>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="glass-card rounded-2xl p-6 mb-8">
          <h2 className="font-display text-xl font-semibold mb-4 flex items-center gap-2">
            <Heart className="h-5 w-5 text-primary" /> Your Preferences
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Cuisines</p>
              <div className="flex flex-wrap gap-1.5">
                {user.cuisinePreferences.map((c) => (
                  <Badge key={c} variant="secondary">{c}</Badge>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Ingredients</p>
              <div className="flex flex-wrap gap-1.5">
                {user.favoriteIngredients.map((c) => (
                  <Badge key={c} variant="secondary">{c}</Badge>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Diet Goals</p>
              <div className="flex flex-wrap gap-1.5">
                {user.dietGoals.map((c) => (
                  <Badge key={c} className="bg-secondary text-secondary-foreground">{c}</Badge>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recently Generated */}
        {searchHistory.length > 0 && (
          <div className="mb-8">
            <h2 className="font-display text-xl font-semibold mb-4 flex items-center gap-2">
              <History className="h-5 w-5 text-primary" /> Recently Generated
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {searchHistory[0].slice(0, 3).map((recipe, i) => (
                <RecipeCard key={recipe.id} recipe={recipe} index={i} />
              ))}
            </div>
          </div>
        )}

        {/* Recommended Recipes */}
        <div>
          <h2 className="font-display text-xl font-semibold mb-4 flex items-center gap-2">
            <ChefHat className="h-5 w-5 text-primary" /> Recommended For You
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recommendedRecipes.slice(0, 1).map((recipe, i) => (
              <RecipeCard key={recipe.id} recipe={recipe} index={i} />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
