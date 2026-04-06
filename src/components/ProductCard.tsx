import { Link } from "react-router-dom";
import { Star, MapPin, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import type { Product } from "@/data/products";

const ProductCard = ({ product }: { product: any }) => {
  const { addToCart } = useCart();
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      unit: product.unit,
      image_url: product.image,
      farmer_id: product.farmer_id
    }, 1);
  };
  return (
    <Link to={`/product/${product.id}`} className="block group">
      <div className="bg-card rounded-xl overflow-hidden border border-border hover:border-primary/30 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
        <div className="relative aspect-square overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            width={512}
            height={512}
          />
          {!product.inStock && (
            <div className="absolute inset-0 bg-foreground/50 flex items-center justify-center">
              <span className="bg-destructive text-destructive-foreground px-4 py-1.5 rounded-full text-sm font-semibold">
                Out of Stock
              </span>
            </div>
          )}
          <span className="absolute top-3 left-3 bg-card/90 backdrop-blur-sm text-foreground text-xs font-semibold px-3 py-1 rounded-full">
            {product.category}
          </span>
        </div>

        <div className="p-5 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-heading font-bold text-lg text-foreground leading-tight">
              {product.name}
            </h3>
            <div className="flex items-center gap-1 shrink-0">
              <Star className="w-4 h-4 fill-accent text-accent" />
              <span className="text-sm font-medium text-foreground">{product.rating}</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
            <MapPin className="w-3.5 h-3.5" />
            <span>{product.farmer} · {product.location}</span>
          </div>

          <div className="flex items-end justify-between pt-2">
            <div>
              <p className="text-2xl font-heading font-bold text-primary">
                ₦{product.price.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">per {product.unit}</p>
            </div>
            <Button
              variant="hero"
              size="sm"
              disabled={!product.inStock}
              className="gap-1.5 rounded-full"
              onClick={handleAddToCart}
            >
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
