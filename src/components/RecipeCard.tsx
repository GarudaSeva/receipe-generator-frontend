import { Heart, BookOpen } from "lucide-react";
import { Recipe } from "@/lib/types";
import { useAppStore } from "@/lib/store";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface RecipeCardProps {
  recipe: Recipe;
  index?: number;
}

export default function RecipeCard({ recipe, index = 0 }: RecipeCardProps) {
  const { toggleFavorite, isFavorite } = useAppStore();
  const navigate = useNavigate();
  const fav = isFavorite(recipe.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="group glass-card overflow-hidden rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1 p-5 border border-border/40"
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex flex-wrap gap-1.5">
          <Badge className="gradient-warm text-primary-foreground border-0 text-[10px] px-2 py-0.5">
            {recipe.cuisine}
          </Badge>
          <Badge variant="secondary" className="text-[10px] bg-secondary/50 text-secondary-foreground px-2 py-0.5">
            {recipe.dietType}
          </Badge>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(recipe);
          }}
          className="rounded-full bg-card/80 p-1.5 backdrop-blur-sm transition-colors hover:bg-card border border-border/50 shadow-sm"
        >
          <Heart className={`h-3.5 w-3.5 transition-colors ${fav ? "fill-primary text-primary" : "text-muted-foreground"}`} />
        </button>
      </div>

      <h3 className="font-display text-lg font-bold leading-tight mb-4 text-foreground group-hover:text-primary transition-colors">
        {recipe.name}
      </h3>

      <Button 
        onClick={() => navigate(`/recipe/${recipe.id}`)}
        variant="outline" 
        size="sm" 
        className="w-full group/btn border-primary/20 hover:border-primary/50 hover:bg-primary/5 text-xs h-9"
      >
        <BookOpen className="h-3.5 w-3.5 mr-2 group-hover/btn:scale-110 transition-transform" />
        View Full Recipe
      </Button>
    </motion.div>
  );
}
