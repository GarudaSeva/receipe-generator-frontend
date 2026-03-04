import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAppStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import MultiSelect from "@/components/MultiSelect";
import TagInput from "@/components/TagInput";
import { DIET_GOALS, DIET_TYPES, CUISINES, ALLERGIES, INGREDIENTS, VEGETABLES, DISHES } from "@/lib/mock-data";
import { motion } from "framer-motion";
import { ChefHat, ArrowRight } from "lucide-react";

export default function SignupPage() {
  const [step, setStep] = useState<"signup" | "survey">("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { signup, updateProfile } = useAppStore();
  const navigate = useNavigate();

  const [dietGoals, setDietGoals] = useState<string[]>([]);
  const [dietType, setDietType] = useState("");
  const [cuisines, setCuisines] = useState<string[]>([]);
  const [allergies, setAllergies] = useState<string[]>([]);
  const [favIngredients, setFavIngredients] = useState<string[]>([]);
  const [favVegetables, setFavVegetables] = useState<string[]>([]);
  const [favDishes, setFavDishes] = useState<string[]>([]);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await signup(name, email, password);
    if (success) {
      setStep("survey");
    }
  };

  const handleSurvey = async () => {
    await updateProfile({ dietGoals, dietType, cuisinePreferences: cuisines, allergies, favoriteIngredients: favIngredients, favoriteVegetables: favVegetables, favoriteDishes: favDishes });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 gradient-hero">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-lg">
        {step === "signup" ? (
          <div className="glass-card rounded-2xl p-8">
            <div className="text-center mb-6">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl gradient-warm">
                <ChefHat className="h-6 w-6 text-primary-foreground" />
              </div>
              <h1 className="font-display text-2xl font-bold">Create your account</h1>
              <p className="mt-1 text-sm text-muted-foreground">Start your personalized cooking journey</p>
            </div>
            <form onSubmit={handleSignup} className="space-y-4">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
              </div>
              <Button type="submit" className="w-full gradient-warm text-primary-foreground border-0">
                Sign Up <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              Already have an account? <Link to="/login" className="text-primary font-medium hover:underline">Login</Link>
            </p>
          </div>
        ) : (
          <div className="glass-card rounded-2xl p-8 max-h-[80vh] overflow-y-auto">
            <div className="text-center mb-6">
              <h1 className="font-display text-2xl font-bold">Help us personalize your recipes</h1>
              <p className="mt-1 text-sm text-muted-foreground">Tell us about your preferences</p>
            </div>
            <div className="space-y-5">
              <MultiSelect label="Diet Goals" options={DIET_GOALS} selected={dietGoals} onChange={setDietGoals} />
              <div>
                <Label>Diet Type</Label>
                <div className="flex flex-wrap gap-2 mt-1">
                  {DIET_TYPES.map((t) => (
                    <button key={t} type="button" onClick={() => setDietType(t)}
                      className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-all ${dietType === t ? "gradient-warm text-primary-foreground border-transparent" : "border-border bg-card text-muted-foreground hover:border-primary/50"}`}
                    >{t}</button>
                  ))}
                </div>
              </div>
              <MultiSelect label="Cuisine Preferences" options={CUISINES} selected={cuisines} onChange={setCuisines} />
              <TagInput label="Allergies" suggestions={ALLERGIES} tags={allergies} onChange={setAllergies} placeholder="Type allergy and press Enter..." />
              <MultiSelect label="Favorite Ingredients" options={INGREDIENTS} selected={favIngredients} onChange={setFavIngredients} />
              <MultiSelect label="Favorite Vegetables" options={VEGETABLES} selected={favVegetables} onChange={setFavVegetables} />
              <MultiSelect label="Favorite Dishes" options={DISHES} selected={favDishes} onChange={setFavDishes} />
            </div>
            <div className="mt-6 flex gap-3">
              <Button variant="outline" onClick={() => navigate("/dashboard")} className="flex-1">Skip Survey</Button>
              <Button onClick={handleSurvey} className="flex-1 gradient-warm text-primary-foreground border-0">
                Complete <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
