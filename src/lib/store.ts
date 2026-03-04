import { create } from "zustand";
import { Recipe, UserProfile } from "./types";
import { DEFAULT_USER } from "./mock-data";
import { toast } from "sonner";

const API_BASE_URL = "http://localhost:5000";

interface AppState {
  isLoggedIn: boolean;
  user: UserProfile;
  favorites: Recipe[];
  recommendedRecipes: Recipe[];
  generatedRecipes: Recipe[];
  searchHistory: Recipe[][];
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  toggleFavorite: (recipe: Recipe) => Promise<void>;
  isFavorite: (id: string) => boolean;
  setRecommendedRecipes: (recipes: Recipe[]) => void;
  setGeneratedRecipes: (recipes: Recipe[]) => void;
  addToSearchHistory: (recipes: Recipe[]) => Promise<void>;
  updateProfile: (profile: Partial<UserProfile>) => Promise<void>;
  initialize: () => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  isLoggedIn: false,
  user: DEFAULT_USER,
  favorites: [],
  recommendedRecipes: [],
  generatedRecipes: [],
  searchHistory: [],

  initialize: async () => {
    const email = localStorage.getItem("userEmail");
    if (email) {
      try {
        const res = await fetch(`${API_BASE_URL}/api/profile/${email}`);
        if (res.ok) {
          const data = await res.json();
          const favRes = await fetch(`${API_BASE_URL}/api/favorites/${email}`);
          const favorites = favRes.ok ? await favRes.json() : [];
          set({
            isLoggedIn: true,
            user: data.profile,
            favorites,
            searchHistory: data.searchHistory || []
          });

          // Fetch personalized recommendations
          const recRes = await fetch(`${API_BASE_URL}/api/recommendations/${email}`);
          if (recRes.ok) {
            const recs = await recRes.json();
            set({ recommendedRecipes: recs });
          }
        }
      } catch (error) {
        console.error("Initialization failed:", error);
      }
    }
  },

  login: async (email, password) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        set({
          isLoggedIn: true,
          user: data.user,
          favorites: data.favorites,
          searchHistory: data.searchHistory || []
        });
        localStorage.setItem("userEmail", email);

        // Fetch recommendations on login
        const recRes = await fetch(`${API_BASE_URL}/api/recommendations/${email}`);
        if (recRes.ok) {
          const recs = await recRes.json();
          set({ recommendedRecipes: recs });
        }

        toast.success("Logged in successfully");
        return true;
      } else {
        toast.error(data.error || "Login failed");
        return false;
      }
    } catch (error) {
      toast.error("Network error during login");
      return false;
    }
  },

  signup: async (name, email, password) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        set({ isLoggedIn: true, user: data.user, favorites: [], searchHistory: [] });
        localStorage.setItem("userEmail", email);
        toast.success("Signed up successfully");
        return true;
      } else {
        toast.error(data.error || "Signup failed");
        return false;
      }
    } catch (error) {
      toast.error("Network error during signup");
      return false;
    }
  },

  logout: () => {
    set({ isLoggedIn: false, user: DEFAULT_USER, favorites: [], searchHistory: [] });
    localStorage.removeItem("userEmail");
    toast.success("Logged out");
  },

  toggleFavorite: async (recipe) => {
    const { user, favorites } = get();
    if (!user.email) return;

    const exists = favorites.find((f) => f.id === recipe.id);
    const method = exists ? "DELETE" : "POST";
    const url = exists
      ? `${API_BASE_URL}/api/favorites/${user.email}/${recipe.id}`
      : `${API_BASE_URL}/api/favorites/${user.email}`;

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: exists ? undefined : JSON.stringify(recipe),
      });
      if (res.ok) {
        const updatedFavs = await res.json();
        set({ favorites: updatedFavs });
        toast.success(exists ? "Removed from favorites" : "Added to favorites");
      }
    } catch (error) {
      toast.error("Failed to update favorites");
    }
  },

  isFavorite: (id) => get().favorites.some((f) => f.id === id),
  setRecommendedRecipes: (recipes) => set({ recommendedRecipes: recipes }),
  setGeneratedRecipes: (recipes) => set({ generatedRecipes: recipes }),
  addToSearchHistory: async (recipes) => {
    const { user, searchHistory } = get();
    if (!user.email) return;

    try {
      const res = await fetch(`${API_BASE_URL}/api/search-history/${user.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(recipes),
      });
      if (res.ok) {
        const updatedHistory = await res.json();
        set({ searchHistory: updatedHistory });
      } else {
        set({ searchHistory: [recipes, ...searchHistory].slice(0, 5) });
      }
    } catch (error) {
      set({ searchHistory: [recipes, ...searchHistory].slice(0, 5) });
    }
  },

  updateProfile: async (profile) => {
    const { user } = get();
    if (!user.email) return;

    try {
      const res = await fetch(`${API_BASE_URL}/api/profile/${user.email}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });
      if (res.ok) {
        const updatedProfile = await res.json();
        set({ user: updatedProfile });

        // Re-fetch recommendations
        const recRes = await fetch(`${API_BASE_URL}/api/recommendations/${user.email}`);
        if (recRes.ok) {
          const recs = await recRes.json();
          set({ recommendedRecipes: recs });
        }

        toast.success("Profile updated");
      }
    } catch (error) {
      toast.error("Failed to update profile");
    }
  },
}));
