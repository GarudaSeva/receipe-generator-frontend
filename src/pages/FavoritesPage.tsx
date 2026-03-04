import { useAppStore } from "@/lib/store";
import RecipeCard from "@/components/RecipeCard";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function FavoritesPage() {
  const { favorites } = useAppStore();

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-3xl font-bold mb-2 flex items-center gap-2">
          <Heart className="h-7 w-7 text-primary" /> Favorites
        </h1>
        <p className="text-muted-foreground mb-8">Your saved recipes collection.</p>

        {favorites.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center">
            <Heart className="mx-auto h-12 w-12 text-muted-foreground/30 mb-4" />
            <h3 className="font-display text-lg font-semibold">No favorites yet</h3>
            <p className="text-sm text-muted-foreground mt-1">Heart recipes to save them here.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {favorites.map((recipe, i) => (
              <RecipeCard key={recipe.id} recipe={recipe} index={i} />
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
