import Link from "next/link";
import { Search, ShoppingCart, User, Menu } from "lucide-react";
import { FaFutbol } from "react-icons/fa";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-card/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <Link href="/" className="flex items-center space-x-2 text-2xl font-bold">
              <FaFutbol className="text-primary h-8 w-8" />
              <span className="hidden sm:inline">MLK<span className="text-primary">goal</span></span>
              <span className="sm:hidden">MLK</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-6 ml-8">
              <Link href="/" className="text-foreground/80 hover:text-primary transition-colors font-medium">
                Accueil
              </Link>
              <Link href="/catalog" className="text-foreground/80 hover:text-primary transition-colors font-medium">
                Catalogue
              </Link>
              <Link href="/countries" className="text-foreground/80 hover:text-primary transition-colors font-medium">
                Par pays
              </Link>
              <Link href="/about" className="text-foreground/80 hover:text-primary transition-colors font-medium">
                À propos
              </Link>
            </nav>
          </div>

          {/* Search bar */}
          <div className="hidden lg:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <input
                type="search"
                placeholder="Rechercher un club, un pays, un maillot..."
                className="w-full pl-10 pr-4 py-2 bg-secondary/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button className="lg:hidden p-2">
              <Search className="h-5 w-5 text-muted-foreground" />
            </button>
            <button className="relative p-2">
              <ShoppingCart className="h-5 w-5 text-muted-foreground" />
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                3
              </span>
            </button>
            <button className="p-2">
              <User className="h-5 w-5 text-muted-foreground" />
            </button>
            <button className="md:hidden p-2">
              <Menu className="h-5 w-5 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <div className="lg:hidden mt-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <input
              type="search"
              placeholder="Rechercher..."
              className="w-full pl-10 pr-4 py-2 bg-secondary/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
            />
          </div>
        </div>
      </div>
    </header>
  );
}