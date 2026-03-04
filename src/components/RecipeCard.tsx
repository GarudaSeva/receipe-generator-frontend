import { Heart } from "lucide-react";
import { Recipe } from "@/lib/types";
import { useAppStore } from "@/lib/store";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

interface RecipeCardProps {
  recipe: Recipe;
  index?: number;
}

export default function RecipeCard({ recipe, index = 0 }: RecipeCardProps) {
  const { toggleFavorite, isFavorite } = useAppStore();
  const fav = isFavorite(recipe.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="group glass-card overflow-hidden rounded-xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <button
          onClick={() => toggleFavorite(recipe)}
          className="absolute right-3 top-3 rounded-full bg-card/80 p-2 backdrop-blur-sm transition-colors hover:bg-card"
        >
          <Heart className={`h-4 w-4 transition-colors ${fav ? "fill-primary text-primary" : "text-muted-foreground"}`} />
        </button>
        <div className="absolute bottom-3 left-3 flex gap-1.5">
          <Badge className="gradient-warm text-primary-foreground border-0 text-xs">{recipe.cuisine}</Badge>
          <Badge variant="secondary" className="text-xs bg-secondary text-secondary-foreground">{recipe.dietType}</Badge>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-display text-lg font-semibold">{recipe.name}</h3>
        <div className="mt-2 flex flex-wrap gap-1">
          {recipe.ingredients.slice(0, 4).map((ing) => (
            <span key={ing} className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">{ing}</span>
          ))}
          {recipe.ingredients.length > 4 && (
            <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">+{recipe.ingredients.length - 4}</span>
          )}
        </div>
        {(recipe.cookTime || recipe.calories) && (
          <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
            {recipe.cookTime && <span>🕐 {recipe.cookTime}</span>}
            {recipe.calories && <span>🔥 {recipe.calories} cal</span>}
          </div>
        )}
      </div>
    </motion.div>
  );
}
