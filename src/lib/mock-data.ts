import { Recipe, UserProfile } from "./types";

export const MOCK_RECIPES: Recipe[] = [
  { id: "1", name: "Butter Chicken", cuisine: "Indian", dietType: "Non-Veg", image: "/images/healthy-bowl.jpg", ingredients: ["Chicken", "Butter", "Tomato", "Cream", "Spices"], cookTime: "45 min", calories: 490 },
  { id: "2", name: "Paneer Tikka Masala", cuisine: "Indian", dietType: "Vegetarian", image: "/images/fresh-salad.jpg", ingredients: ["Paneer", "Tomato", "Onion", "Cream", "Spices"], cookTime: "35 min", calories: 380 },
  { id: "3", name: "Egg Fried Rice", cuisine: "Chinese", dietType: "Egg + Veg", image: "/images/healthy-bowl.jpg", ingredients: ["Rice", "Egg", "Vegetables", "Soy Sauce"], cookTime: "20 min", calories: 320 },
  { id: "4", name: "Pasta Primavera", cuisine: "Italian", dietType: "Vegetarian", image: "/images/fresh-salad.jpg", ingredients: ["Pasta", "Bell Peppers", "Zucchini", "Olive Oil"], cookTime: "25 min", calories: 350 },
  { id: "5", name: "Chicken Biryani", cuisine: "Indian", dietType: "Non-Veg", image: "/images/healthy-bowl.jpg", ingredients: ["Chicken", "Basmati Rice", "Onion", "Spices"], cookTime: "60 min", calories: 550 },
  { id: "6", name: "Tofu Stir Fry", cuisine: "Chinese", dietType: "Vegan", image: "/images/fresh-salad.jpg", ingredients: ["Tofu", "Broccoli", "Soy Sauce", "Ginger"], cookTime: "15 min", calories: 220 },
  { id: "7", name: "Mexican Tacos", cuisine: "Mexican", dietType: "Non-Veg", image: "/images/healthy-bowl.jpg", ingredients: ["Tortilla", "Chicken", "Salsa", "Lettuce"], cookTime: "20 min", calories: 380 },
  { id: "8", name: "Mediterranean Salad", cuisine: "Mediterranean", dietType: "Vegan", image: "/images/fresh-salad.jpg", ingredients: ["Cucumber", "Tomato", "Olives", "Feta"], cookTime: "10 min", calories: 180 },
  { id: "9", name: "Tandoori Fish", cuisine: "Indian", dietType: "Non-Veg", image: "/images/healthy-bowl.jpg", ingredients: ["Fish", "Yogurt", "Tandoori Spice", "Lemon"], cookTime: "30 min", calories: 290 },
  { id: "10", name: "Spinach Dal", cuisine: "Indian", dietType: "Vegan", image: "/images/fresh-salad.jpg", ingredients: ["Lentils", "Spinach", "Tomato", "Cumin"], cookTime: "30 min", calories: 240 },
];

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

export const DIET_GOALS = ["High Protein", "Weight Loss", "Low Carb", "Balanced Diet"];
export const DIET_TYPES = ["Vegetarian", "Non Vegetarian", "Vegan", "Egg + Veg", "Veg + Non Veg"];
export const CUISINES = ["Indian", "Chinese", "Italian", "Mexican", "Tandoori", "Mediterranean"];
export const ALLERGIES = ["Peanut", "Dairy", "Gluten", "Soy", "Seafood"];
export const INGREDIENTS = ["Chicken", "Mutton", "Fish", "Egg", "Paneer", "Tofu", "Vegetables"];
export const VEGETABLES = ["Onion", "Tomato", "Spinach", "Broccoli", "Carrot"];
export const DISHES = ["Biryani", "Tandoori Chicken", "Fried Rice", "Pasta", "Paneer Butter Masala"];
