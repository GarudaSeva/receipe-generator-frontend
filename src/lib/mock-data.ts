import { Recipe, UserProfile } from "./types";

export const MOCK_RECIPES: Recipe[] = [];

export const DEFAULT_USER: UserProfile = {
  name: "Alex Johnson",
  email: "alex@example.com",
  dietGoals: ["High Protein", "Weight Loss"],
  dietType: "Non Vegetarian",
  cuisinePreferences: ["Indian", "Italian", "Chinese"],
  allergies: ["Peanut"],
  favoriteIngredients: ["Chicken", "Egg", "Paneer"],
  favoriteVegetables: ["Onion", "Tomato", "Spinach"],
  favoriteDishes: ["Biryani", "Pasta", "Tandoori Chicken"],
};

export const DIET_GOALS = ["High Protein", "Vegan", "Vegetarian", "Non Vegetarian"];
export const DIET_TYPES = ["Vegetarian", "Non Vegetarian", "Vegan", "High Protein", "Balanced"];
export const CUISINES = [
  "Indian", "Chinese", "Italian", "Mexican", "Thai",
  "French", "Japanese", "Greek", "Spanish", "British",
  "Vietnamese", "Korean", "Moroccan", "British", "Filipino"
];
export const ALLERGIES = ["Peanut", "Dairy", "Gluten", "Soy", "Seafood"];
export const INGREDIENTS = ["Chicken", "Mutton", "Fish", "Egg", "Paneer", "Tofu", "Rice", "Tomato", "Onion", "Garlic"];
export const VEGETABLES = ["Onion", "Tomato", "Spinach", "Broccoli", "Carrot", "Garlic", "Ginger"];
export const DISHES = ["Biryani", "Tandoori Chicken", "Fried Rice", "Pasta", "Paneer Butter Masala"];
