import { useState } from "react";
import { useAppStore } from "@/lib/store";
import { ALLERGIES, DIET_GOALS, CUISINES } from "@/lib/mock-data";
import RecipeCard from "@/components/RecipeCard";
import MultiSelect from "@/components/MultiSelect";
import TagInput from "@/components/TagInput";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion } from "framer-motion";
import { Sparkles, Loader2 } from "lucide-react";
import { toast } from "sonner";

const API_BASE_URL = "http://localhost:5000";

export default function GeneratePage() {
  const [ingredients, setIngredients] = useState("");
  const [allergies, setAllergies] = useState<string[]>([]);
  const [dietGoal, setDietGoal] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [topN, setTopN] = useState("1");
  const [loading, setLoading] = useState(false);
  const { generatedRecipes, setGeneratedRecipes, addToSearchHistory } = useAppStore();

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ingredients.trim()) {
      toast.error("Please enter some ingredients");
      return;
    }
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/recommend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ingredients: ingredients.split(/,/).map(s => s.trim()).filter(Boolean),
          allergies,
          diet_goal: dietGoal,
          cuisine,
          top_n: parseInt(topN),
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setGeneratedRecipes(data);
        addToSearchHistory(data);
        toast.success("Recipes generated!");
      } else {
        toast.error(data.error || "Failed to generate recipes");
      }
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl font-bold md:text-4xl">Generate Personalized Recipes</h1>
          <p className="mt-2 text-muted-foreground">Enter your ingredients and preferences to get AI-powered recipe suggestions.</p>
        </div>

        <div className="mx-auto max-w-2xl glass-card rounded-2xl p-6 mb-8">
          <form onSubmit={handleGenerate} className="space-y-5">
            <div>
              <Label htmlFor="ingredients">Ingredients</Label>
              <Input id="ingredients" value={ingredients} onChange={(e) => setIngredients(e.target.value)}
                placeholder="chicken breast, noodles, bell pepper" className="mt-1" />
            </div>
            <TagInput label="Allergies" suggestions={ALLERGIES} tags={allergies} onChange={setAllergies} placeholder="Type allergy and press Enter..." />
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <Label>Diet Goal</Label>
                <Select value={dietGoal} onValueChange={setDietGoal}>
                  <SelectTrigger className="mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    {DIET_GOALS.map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Cuisine</Label>
                <Select value={cuisine} onValueChange={setCuisine}>
                  <SelectTrigger className="mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    {CUISINES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Number of Recipes</Label>
                <Select value={topN} onValueChange={setTopN}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="3 Recipes" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 Recipe</SelectItem>
                    <SelectItem value="2">2 Recipes</SelectItem>
                    <SelectItem value="3">3 Recipes</SelectItem>
                    <SelectItem value="5">5 Recipes</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button type="submit" disabled={loading} className="w-full gradient-warm text-primary-foreground border-0" size="lg">
              {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</> : <><Sparkles className="mr-2 h-4 w-4" /> Generate Recipes</>}
            </Button>
          </form>
        </div>

        {generatedRecipes.length > 0 ? (
          <div>
            <h2 className="font-display text-xl font-semibold mb-4">Generated Recipes</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {generatedRecipes.map((recipe, i) => (
                <RecipeCard key={recipe.id} recipe={recipe} index={i} />
              ))}
            </div>
          </div>
        ) : !loading && ingredients && (
          <div className="text-center py-12 glass-card rounded-2xl">
            <p className="text-muted-foreground">No recipes found for these ingredients. Try different ones!</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
