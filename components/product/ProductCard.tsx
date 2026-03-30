import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingBag } from "lucide-react";
import { Product } from "@/lib/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group relative bg-card rounded-xl border border-border overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300">
      {/* Badge */}
      {product.category === 'home' && (
        <div className="absolute top-3 left-3 z-10 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
          Domicile
        </div>
      )}
      {product.category === 'away' && (
        <div className="absolute top-3 left-3 z-10 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
          Extérieur
        </div>
      )}
      {product.category === 'third' && (
        <div className="absolute top-3 left-3 z-10 bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full">
          Third
        </div>
      )}

      {/* Image */}
      <div className="aspect-square relative overflow-hidden bg-gradient-to-br from-secondary to-card">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Quick add to cart */}
        <button className="absolute bottom-4 right-4 bg-primary text-primary-foreground p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-primary/90">
          <ShoppingBag className="h-5 w-5" />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              {product.country}
            </span>
            <h3 className="font-bold text-lg leading-tight mt-1 line-clamp-1">
              <Link href={`/product/${product.slug}`} className="hover:text-primary transition-colors">
                {product.club}
              </Link>
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
              {product.name}
            </p>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center space-x-1 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'text-amber-500 fill-amber-500' : 'text-muted-foreground'}`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">
            ({product.reviewCount})
          </span>
        </div>

        {/* Colors */}
        <div className="flex items-center space-x-2 mb-4">
          <span className="text-xs text-muted-foreground">Couleurs :</span>
          <div className="flex space-x-1">
            {product.colors.slice(0, 3).map((color, i) => (
              <div
                key={i}
                className="h-4 w-4 rounded-full border border-border"
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
            {product.colors.length > 3 && (
              <span className="text-xs text-muted-foreground">+{product.colors.length - 3}</span>
            )}
          </div>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-bold">{product.price}€</span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  {product.originalPrice}€
                </span>
              )}
            </div>
            <div className="text-xs text-muted-foreground">
              Taille : {product.sizes.join(', ')}
            </div>
          </div>
          <Link
            href={`/product/${product.slug}`}
            className="bg-secondary hover:bg-secondary/80 text-foreground font-medium px-4 py-2 rounded-lg transition-colors text-sm"
          >
            Voir
          </Link>
        </div>
      </div>
    </div>
  );
}