import { Heart, BookOpen, Activity, Zap, ClipboardList } from "lucide-react";
import { Recipe } from "@/lib/types";
import { useAppStore } from "@/lib/store";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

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
          onClick={() => toggleFavorite(recipe)}
          className="rounded-full bg-card/80 p-1.5 backdrop-blur-sm transition-colors hover:bg-card border border-border/50 shadow-sm"
        >
          <Heart className={`h-3.5 w-3.5 transition-colors ${fav ? "fill-primary text-primary" : "text-muted-foreground"}`} />
        </button>
      </div>

      <h3 className="font-display text-lg font-bold leading-tight mb-3 text-foreground group-hover:text-primary transition-colors">
        {recipe.name}
      </h3>

      <div className="space-y-3">
        <div>
          <p className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground/60 mb-1.5 flex items-center gap-1">
            <ClipboardList className="h-3 w-3" /> Ingredients
          </p>
          <div className="flex flex-wrap gap-1.5">
            {recipe.ingredients.slice(0, 6).map((ing) => (
              <span 
                key={ing} 
                className="rounded-lg bg-muted/40 border border-border/20 px-2 py-1 text-[11px] text-foreground/70"
              >
                {ing}
              </span>
            ))}
            {recipe.ingredients.length > 6 && (
              <span className="text-[11px] text-muted-foreground self-center">+{recipe.ingredients.length - 6} more</span>
            )}
          </div>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm" className="w-full mt-2 group/btn border-primary/20 hover:border-primary/50 hover:bg-primary/5 text-xs h-9">
              <BookOpen className="h-3.5 w-3.5 mr-2 group-hover/btn:scale-110 transition-transform" />
              View Full Recipe
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden flex flex-col p-0 gap-0 border-primary/20 bg-background/95 backdrop-blur-xl">
            <DialogHeader className="p-6 pb-4 border-b border-border/50">
              <div className="flex items-center gap-2 mb-1">
                <Badge className="gradient-warm border-0">{recipe.cuisine}</Badge>
                <Badge variant="outline">{recipe.dietType}</Badge>
              </div>
              <DialogTitle className="font-display text-2xl font-bold text-foreground">
                {recipe.name}
              </DialogTitle>
            </DialogHeader>
            
            <ScrollArea className="flex-1 p-6 pt-4">
              <div className="space-y-8">
                {/* Process */}
                {recipe.process && recipe.process.length > 0 && (
                  <section>
                    <h4 className="font-display font-bold text-lg mb-4 flex items-center gap-2 text-primary">
                      <Zap className="h-5 w-5 fill-primary/20" /> Preparation Process
                    </h4>
                    <div className="space-y-4">
                      {recipe.process.map((step, i) => (
                        <div key={i} className="flex gap-4">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary border border-primary/20">
                            {i + 1}
                          </span>
                          <p className="text-sm leading-relaxed text-muted-foreground">{step}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Nutrition */}
                {recipe.nutrition && (
                  <section className="rounded-2xl bg-primary/5 border border-primary/10 p-5">
                    <h4 className="font-display font-bold text-sm uppercase tracking-widest mb-3 flex items-center gap-2 text-primary">
                      <Activity className="h-4 w-4" /> Nutritional Values
                    </h4>
                    <p className="text-sm text-foreground/80 leading-relaxed italic">
                      {recipe.nutrition}
                    </p>
                  </section>
                )}

                {/* Benefits */}
                {recipe.benefits && (
                  <section className="rounded-2xl bg-warm-50/10 border border-orange-200/20 p-5 gradient-warm-subtle">
                    <h4 className="font-display font-bold text-sm uppercase tracking-widest mb-3 flex items-center gap-2 text-orange-600 dark:text-orange-400">
                      <Heart className="h-4 w-4" /> Health Benefits
                    </h4>
                    <p className="text-sm text-foreground/80 leading-relaxed">
                      {recipe.benefits}
                    </p>
                  </section>
                )}
                
                <div className="pb-4">
                  <p className="text-[10px] text-muted-foreground/50 text-center uppercase tracking-tighter">
                    Generated by Gemini AI • ID: {recipe.id}
                  </p>
                </div>
              </div>
            </ScrollArea>
          </DialogContent>
        </Dialog>
      </div>
    </motion.div>
  );
}
