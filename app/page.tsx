import ProductCard from "@/components/product/ProductCard";
import FilterSidebar from "@/components/catalog/FilterSidebar";
import { products, countries } from "@/lib/products";
import { FaFutbol, FaShippingFast, FaShieldAlt, FaTags } from "react-icons/fa";
import { ChevronRight, TrendingUp, Star } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const featuredProducts = products.slice(0, 12);
  const topRated = products.sort((a, b) => b.rating - a.rating).slice(0, 4);

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 via-card to-card border border-border p-8 md:p-12">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            Maillots de football <span className="text-primary">latino‑américains</span> authentiques
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Découvrez notre collection exclusive des plus grands clubs du Brésil, d&apos;Argentine, de Colombie, du Mexique et plus encore.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/catalog"
              className="bg-primary text-primary-foreground font-bold px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
            >
              Explorer le catalogue
              <ChevronRight className="h-5 w-5" />
            </Link>
            <Link
              href="/countries"
              className="bg-secondary text-foreground font-medium px-6 py-3 rounded-lg hover:bg-secondary/80 transition-colors"
            >
              Par pays
            </Link>
          </div>
        </div>
        <div className="absolute right-8 bottom-8 hidden lg:block">
          <FaFutbol className="h-48 w-48 text-primary/20" />
        </div>
      </section>

      {/* Features */}
      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-card border border-border rounded-xl p-6 flex items-start space-x-4">
            <FaShippingFast className="text-primary h-8 w-8 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-lg mb-1">Livraison rapide</h3>
              <p className="text-sm text-muted-foreground">Expédition sous 24‑48h en France et Europe</p>
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 flex items-start space-x-4">
            <FaShieldAlt className="text-primary h-8 w-8 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-lg mb-1">Garantie authenticité</h3>
              <p className="text-sm text-muted-foreground">Produits officiels avec certificat</p>
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 flex items-start space-x-4">
            <FaTags className="text-primary h-8 w-8 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-lg mb-1">Prix compétitifs</h3>
              <p className="text-sm text-muted-foreground">Meilleur rapport qualité‑prix du marché</p>
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 flex items-start space-x-4">
            <Star className="text-primary h-8 w-8 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-lg mb-1">Avis clients</h3>
              <p className="text-sm text-muted-foreground">4.8/5 sur 1200+ évaluations</p>
            </div>
          </div>
        </div>
      </section>

      {/* Catalogue with filters */}
      <section>
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters */}
          <div className="lg:w-1/4">
            <FilterSidebar />
            {/* Top rated */}
            <div className="mt-8 bg-card border border-border rounded-xl p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Les mieux notés
              </h3>
              <div className="space-y-4">
                {topRated.map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    className="flex items-center space-x-3 group"
                  >
                    <div className="relative h-16 w-16 rounded-lg bg-secondary/50 overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="h-12 w-12" style={{ backgroundColor: product.colors[0] }} />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm group-hover:text-primary transition-colors line-clamp-1">
                        {product.club}
                      </h4>
                      <div className="flex items-center">
                        <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
                        <span className="text-xs text-muted-foreground ml-1">{product.rating.toFixed(1)}</span>
                      </div>
                      <span className="text-sm font-bold">{product.price}€</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Product grid */}
          <div className="lg:w-3/4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
              <div>
                <h2 className="text-3xl font-bold">Catalogue des maillots</h2>
                <p className="text-muted-foreground">
                  {products.length} produits disponibles · Livraison gratuite à partir de 100€
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <select className="bg-secondary/50 border border-border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                  <option value="popular">Popularité</option>
                  <option value="price-asc">Prix croissant</option>
                  <option value="price-desc">Prix décroissant</option>
                  <option value="newest">Nouveautés</option>
                </select>
                <div className="text-sm text-muted-foreground">
                  Page <span className="font-bold text-foreground">1</span> sur {Math.ceil(products.length / 12)}
                </div>
              </div>
            </div>

            {/* Product grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.map((product) => (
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
                    className={`px-4 py-2 rounded-lg transition-colors ${page === 1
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
          </div>
        </div>
      </section>

      {/* Countries section */}
      <section>
        <h2 className="text-3xl font-bold mb-8">Explorer par pays</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {countries.map((country) => (
            <Link
              key={country.code}
              href={`/catalog?country=${country.code}`}
              className="bg-card border border-border rounded-xl p-4 flex flex-col items-center justify-center hover:border-primary transition-colors group"
            >
              <div className="text-4xl mb-2" role="img" aria-label={country.name}>
                {getFlagEmoji(country.code)}
              </div>
              <span className="font-medium text-sm text-center group-hover:text-primary transition-colors">
                {country.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/30 rounded-2xl p-12">
        <h2 className="text-3xl font-bold mb-4">Prêt à soutenir votre club favori ?</h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Rejoignez des milliers de fans satisfaits et obtenez votre maillot officiel dès maintenant.
        </p>
        <Link
          href="/catalog"
          className="inline-flex items-center bg-primary text-primary-foreground font-bold px-8 py-4 rounded-lg hover:bg-primary/90 transition-colors text-lg"
        >
          Voir tous les produits
          <ChevronRight className="ml-2 h-5 w-5" />
        </Link>
      </section>
    </div>
  );
}

// Helper to get flag emoji from country code
function getFlagEmoji(countryCode: string) {
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}