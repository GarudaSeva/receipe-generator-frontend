import { create } from "zustand";
import { Recipe, UserProfile } from "./types";
import { DEFAULT_USER, MOCK_RECIPES } from "./mock-data";

interface AppState {
  isLoggedIn: boolean;
  user: UserProfile;
  favorites: Recipe[];
  recommendedRecipes: Recipe[];
  generatedRecipes: Recipe[];
  searchHistory: Recipe[][];
  login: (email: string, password: string) => void;
  signup: (name: string, email: string, password: string) => void;
  logout: () => void;
  toggleFavorite: (recipe: Recipe) => void;
  isFavorite: (id: string) => boolean;
  setRecommendedRecipes: (recipes: Recipe[]) => void;
  setGeneratedRecipes: (recipes: Recipe[]) => void;
  addToSearchHistory: (recipes: Recipe[]) => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  isLoggedIn: false,
  user: DEFAULT_USER,
  favorites: [],
  recommendedRecipes: MOCK_RECIPES,
  generatedRecipes: [],
  searchHistory: [],
  login: () => set({ isLoggedIn: true }),
  signup: (name, email) => set({ isLoggedIn: true, user: { ...get().user, name, email } }),
  logout: () => set({ isLoggedIn: false }),
  toggleFavorite: (recipe) => {
    const favs = get().favorites;
    const exists = favs.find((f) => f.id === recipe.id);
    set({ favorites: exists ? favs.filter((f) => f.id !== recipe.id) : [...favs, recipe] });
  },
  isFavorite: (id) => get().favorites.some((f) => f.id === id),
  setRecommendedRecipes: (recipes) => set({ recommendedRecipes: recipes }),
  setGeneratedRecipes: (recipes) => set({ generatedRecipes: recipes }),
  addToSearchHistory: (recipes) => set({ searchHistory: [recipes, ...get().searchHistory].slice(0, 5) }),
  updateProfile: (profile) => set({ user: { ...get().user, ...profile } }),
}));
