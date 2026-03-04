import { ChefHat } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <div className="gradient-warm rounded-lg p-2">
                <ChefHat className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-display text-lg font-bold">SmartRecipe AI</span>
            </Link>
            <p className="mt-3 text-sm text-muted-foreground">
              AI-powered personalized recipe generation for everyone.
            </p>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-3">Product</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <Link to="/generate" className="hover:text-foreground transition-colors">Generate Recipe</Link>
              <Link to="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link>
              <Link to="/favorites" className="hover:text-foreground transition-colors">Favorites</Link>
            </div>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-3">Company</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">About</a>
              <a href="#" className="hover:text-foreground transition-colors">Contact</a>
              <a href="#" className="hover:text-foreground transition-colors">Blog</a>
            </div>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-3">Legal</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          © 2026 SmartRecipe AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
