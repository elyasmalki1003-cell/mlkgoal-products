import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Star, ChevronLeft, ShoppingBag, Truck, Shield, RefreshCw, Share2 } from "lucide-react";
import { getProductBySlug, products } from "@/lib/products";
import ProductCard from "@/components/product/ProductCard";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  // Related products (same country or club)
  const related = products
    .filter(p => p.id !== product.id && (p.country === product.country || p.club === product.club))
    .slice(0, 4);

  return (
    <div className="space-y-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-muted-foreground">
        <ol className="flex items-center space-x-2">
          <li>
            <Link href="/" className="hover:text-primary transition-colors">
              Accueil
            </Link>
          </li>
          <li><ChevronLeft className="h-4 w-4 rotate-180" /></li>
          <li>
            <Link href="/catalog" className="hover:text-primary transition-colors">
              Catalogue
            </Link>
          </li>
          <li><ChevronLeft className="h-4 w-4 rotate-180" /></li>
          <li>
            <Link href={`/catalog?country=${product.country}`} className="hover:text-primary transition-colors">
              {product.country}
            </Link>
          </li>
          <li><ChevronLeft className="h-4 w-4 rotate-180" /></li>
          <li className="text-foreground font-medium">{product.club}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image gallery */}
        <div>
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-secondary to-card border border-border">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-contain p-8"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="flex space-x-4 mt-4">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                className="relative h-20 w-20 rounded-lg overflow-hidden border-2 border-border hover:border-primary transition-colors"
              >
                <Image src={img} alt={`${product.name} view ${idx + 1}`} fill className="object-contain p-2" />
              </button>
            ))}
          </div>
        </div>

        {/* Product info */}
        <div className="space-y-8">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                {product.category === 'home' ? 'Domicile' : product.category === 'away' ? 'Extérieur' : 'Third'}
              </span>
              <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
                <Share2 className="h-5 w-5" />
              </button>
            </div>
            <h1 className="text-4xl font-bold mt-4">{product.club} {new Date().getFullYear()} Jersey</h1>
            <p className="text-xl text-muted-foreground mt-2">{product.name}</p>

            {/* Rating */}
            <div className="flex items-center space-x-2 mt-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${i < Math.floor(product.rating) ? 'text-amber-500 fill-amber-500' : 'text-muted-foreground'}`}
                  />
                ))}
              </div>
              <span className="font-medium">{product.rating.toFixed(1)}</span>
              <span className="text-muted-foreground">({product.reviewCount} avis)</span>
              <span className="text-muted-foreground">|</span>
              <span className="text-green-500 font-medium">En stock ({product.stock} unités)</span>
            </div>
          </div>

          {/* Price */}
          <div className="space-y-2">
            <div className="flex items-baseline space-x-4">
              <span className="text-5xl font-bold">{product.price}€</span>
              {product.originalPrice && (
                <>
                  <span className="text-2xl text-muted-foreground line-through">{product.originalPrice}€</span>
                  <span className="text-lg font-bold text-green-500">
                    -{Math.round(100 - (product.price / product.originalPrice) * 100)}%
                  </span>
                </>
              )}
            </div>
            <p className="text-sm text-muted-foreground">TVA incluse. Frais de port calculés à l&apos;étape suivante.</p>
          </div>

          {/* Colors */}
          <div>
            <h3 className="font-bold text-lg mb-3">Couleurs disponibles</h3>
            <div className="flex flex-wrap gap-3">
              {product.colors.map((color, idx) => (
                <button
                  key={idx}
                  className="flex items-center space-x-2 px-4 py-3 rounded-lg border border-border hover:border-primary transition-colors"
                >
                  <div className="h-6 w-6 rounded-full" style={{ backgroundColor: color }} />
                  <span className="font-medium">Couleur {idx + 1}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div>
            <h3 className="font-bold text-lg mb-3">Choisir la taille</h3>
            <div className="grid grid-cols-5 gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  className="py-3 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-colors font-medium"
                >
                  {size}
                </button>
              ))}
            </div>
            <Link href="/size-guide" className="inline-block mt-2 text-sm text-primary hover:underline">
              Guide des tailles
            </Link>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="flex-1 bg-primary text-primary-foreground font-bold py-4 rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-3">
              <ShoppingBag className="h-5 w-5" />
              Ajouter au panier
            </button>
            <button className="flex-1 bg-secondary text-foreground font-bold py-4 rounded-lg hover:bg-secondary/80 transition-colors">
              Acheter maintenant
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-border">
            <div className="flex items-center space-x-3">
              <Truck className="h-8 w-8 text-primary" />
              <div>
                <h4 className="font-bold">Livraison gratuite</h4>
                <p className="text-sm text-muted-foreground">Dès 100€ d&apos;achat</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <RefreshCw className="h-8 w-8 text-primary" />
              <div>
                <h4 className="font-bold">Retours gratuits</h4>
                <p className="text-sm text-muted-foreground">Sous 30 jours</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-primary" />
              <div>
                <h4 className="font-bold">Paiement sécurisé</h4>
                <p className="text-sm text-muted-foreground">CB, PayPal, Apple Pay</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-border">
        <div className="flex space-x-8">
          {['Description', 'Caractéristiques', 'Avis', 'Livraison'].map((tab) => (
            <button
              key={tab}
              className={`py-4 font-medium border-b-2 ${tab === 'Description' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h3 className="text-2xl font-bold mb-4">Description</h3>
          <p className="text-lg text-muted-foreground mb-6">{product.description}</p>
          <h4 className="text-xl font-bold mb-3">Caractéristiques</h4>
          <ul className="space-y-2">
            {product.features.map((feature, idx) => (
              <li key={idx} className="flex items-center">
                <div className="h-2 w-2 bg-primary rounded-full mr-3" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-card border border-border rounded-xl p-6">
          <h4 className="text-xl font-bold mb-4">Spécifications</h4>
          <dl className="space-y-3">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Club</dt>
              <dd className="font-medium">{product.club}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Pays</dt>
              <dd className="font-medium">{product.country}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Saison</dt>
              <dd className="font-medium">{new Date().getFullYear()}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Matériau</dt>
              <dd className="font-medium">100% Polyester</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Entretien</dt>
              <dd className="font-medium">Lavable en machine</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div>
          <h2 className="text-3xl font-bold mb-8">Produits associés</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}