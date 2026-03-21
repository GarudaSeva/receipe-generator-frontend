import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAppStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import TagInput from "@/components/TagInput";
import { motion } from "framer-motion";
import { ChefHat, ArrowRight, Loader2 } from "lucide-react";

export default function SignupPage() {
  const [step, setStep] = useState<"signup" | "survey">("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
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
    setLoading(true);
    try {
      const success = await signup(name, email, password);
      if (success) {
        setStep("survey");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSurvey = async () => {
    setLoading(true);
    try {
      await updateProfile({ 
        dietGoals, 
        dietType, 
        cuisinePreferences: cuisines, 
        allergies, 
        favoriteIngredients: favIngredients, 
        favoriteVegetables: favVegetables, 
        favoriteDishes: favDishes 
      });
      navigate("/dashboard");
    } finally {
      setLoading(false);
    }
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
               <Button type="submit" disabled={loading} className="w-full gradient-warm text-primary-foreground border-0">
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Signing up...
                  </>
                ) : (
                  <>
                    Sign Up <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </form>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              Already have an account? <Link to="/login" className="text-primary font-medium hover:underline">Login</Link>
            </p>
          </div>
        ) : (
          <div className="glass-card rounded-2xl p-8 max-h-[80vh] overflow-y-auto">
            <div className="text-center mb-6">
              <h1 className="font-display text-2xl font-bold">Personalize your experience</h1>
              <p className="mt-1 text-sm text-muted-foreground">Enter your preferences (free-text)</p>
            </div>
            <div className="space-y-5">
              <div>
                <Label>Diet Type</Label>
                <Input 
                  value={dietType} 
                  onChange={(e) => setDietType(e.target.value)} 
                  placeholder="e.g. Vegetarian, Non-Veg, Keto" 
                  className="mt-1"
                />
              </div>
              <TagInput label="Diet Goals" tags={dietGoals} onChange={setDietGoals} placeholder="e.g. Muscle gain, Weight loss" />
              <TagInput label="Cuisine Preferences" tags={cuisines} onChange={setCuisines} placeholder="e.g. Indian, Chinese" />
              <TagInput label="Allergies" tags={allergies} onChange={setAllergies} placeholder="e.g. Peanuts, Seafood" />
              <TagInput label="Favorite Ingredients" tags={favIngredients} onChange={setFavIngredients} placeholder="e.g. Chicken, Paneer" />
              <TagInput label="Favorite Vegetables" tags={favVegetables} onChange={setFavVegetables} placeholder="e.g. Broccoli, Spinach" />
              <TagInput label="Favorite Dishes" tags={favDishes} onChange={setFavDishes} placeholder="e.g. Pizza, Pasta" />
            </div>
            <div className="mt-6 flex gap-3">
              <Button variant="outline" onClick={() => navigate("/dashboard")} className="flex-1">Skip</Button>
               <Button onClick={handleSurvey} disabled={loading} className="flex-1 gradient-warm text-primary-foreground border-0">
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Completing...
                  </>
                ) : (
                  <>
                    Complete <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
