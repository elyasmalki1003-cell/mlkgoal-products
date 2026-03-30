import ProductCard from "@/components/product/ProductCard";
import FilterSidebar from "@/components/catalog/FilterSidebar";
import { products } from "@/lib/products";
import { Filter, Grid, List } from "lucide-react";

export default function CatalogPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-4">Catalogue des maillots</h1>
        <p className="text-gray-400">
          Parcourez notre sélection de maillots officiels et personnalisables des plus grands clubs d’Amérique latine.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="lg:w-1/4">
          <FilterSidebar />
          {/* Additional info */}
          <div className="mt-8 bg-card border border-border rounded-xl p-6">
            <h3 className="font-bold text-lg mb-4">Conseil d&apos;expert</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Pour un ajustement parfait, nous recommandons de choisir une taille au‑dessus de votre taille habituelle
              si vous préférez un fit ample.
            </p>
            <div className="text-xs text-muted-foreground">
              <strong>Note :</strong> Les maillots présentés sont des mockups. Les produits réels peuvent varier.
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="lg:w-3/4">
          {/* Controls */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Affichage de <strong className="text-foreground">1-12</strong> sur{" "}
                <strong className="text-foreground">{products.length}</strong> produits
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <button className="p-2 rounded-lg bg-secondary text-foreground">
                  <Grid className="h-4 w-4" />
                </button>
                <button className="p-2 rounded-lg text-muted-foreground hover:text-foreground">
                  <List className="h-4 w-4" />
                </button>
              </div>
              <select className="bg-secondary/50 border border-border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                <option value="popular">Popularité</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
                <option value="newest">Nouveautés</option>
                <option value="rating">Mieux notés</option>
              </select>
            </div>
          </div>

          {/* Product grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-12">
            <nav className="flex items-center space-x-2">
              <button className="bg-secondary hover:bg-secondary/80 text-foreground px-4 py-2 rounded-lg transition-colors">
                Précédent
              </button>
              {[1, 2, 3, 4, 5].map((page) => (
                <button
                  key={page}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    page === 1
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary hover:bg-secondary/80 text-foreground"
                  }`}
                >
                  {page}
                </button>
              ))}
              <button className="bg-secondary hover:bg-secondary/80 text-foreground px-4 py-2 rounded-lg transition-colors">
                Suivant
              </button>
            </nav>
          </div>

          {/* Description */}
          <div className="mt-12 bg-card border border-border rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-4">Catalogue MLKgoal</h2>
            <p className="text-muted-foreground mb-4">
              MLKgoal est le spécialiste des maillots de football latino‑américains. Notre catalogue rassemble les
              équipements des clubs les plus emblématiques du Brésil, d&apos;Argentine, de Colombie, du Mexique,
              d&apos;Uruguay, du Chili, du Pérou et d&apos;Équateur.
            </p>
            <p className="text-muted-foreground">
              Tous nos produits sont des reproductions officielles avec les couleurs, badges et sponsors authentiques.
              Nous veillons à ce que chaque maillot soit confectionné dans des matériaux techniques offrant confort et
              durabilité.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}