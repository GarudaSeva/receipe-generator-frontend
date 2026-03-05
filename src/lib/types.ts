export interface Recipe {
  id: string;
  name: string;
  cuisine: string;
  dietType: string;
  image?: string;
  ingredients: string[];
  process?: string[];
  nutrition?: string;
  benefits?: string;
  cookTime?: string;
  prepTime?: string;
  servings?: string;
  difficulty?: string;
  tips?: string[];
  pairing?: string;
  calories?: number;
}

export interface UserProfile {
  name: string;
  email: string;
  dietGoals: string[];
  dietType: string;
  cuisinePreferences: string[];
  allergies: string[];
  favoriteIngredients: string[];
  favoriteVegetables: string[];
  favoriteDishes: string[];
}

export interface RecipeGeneratorForm {
  ingredients: string;
  allergies: string[];
  dietGoal: string;
  cuisine: string;
  topN: number;
}
