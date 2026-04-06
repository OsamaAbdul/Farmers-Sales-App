import { useAllProducts } from "@/hooks/useProducts";
import ProductCard from "./ProductCard";
import { Button } from "./ui/button";
import { ArrowRight, ShoppingBasket } from "lucide-react";
import { Link } from "react-router-dom";

const FeaturedProducts = () => {
  const { data: products, isLoading } = useAllProducts();

  // Pick the first 4 products for the homepage
  const featured = products?.slice(0, 4).map((p: any) => ({
    ...p,
    image: p.image_url,
    inStock: p.in_stock,
    farmer: p.farmer?.full_name || "Verified Farmer",
    location: p.location || p.farmer?.location || "Nigeria",
  })) || [];

  if (isLoading) {
    return (
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div className="h-10 w-48 bg-muted animate-pulse rounded-lg" />
            <div className="h-10 w-32 bg-muted animate-pulse rounded-full" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="aspect-[4/5] bg-muted animate-pulse rounded-2xl" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (featured.length === 0) return null;

  return (
    <section className="py-24 bg-card relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-sm mb-3">
              <ShoppingBasket className="w-5 h-5" /> Fresh Deals
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground leading-tight">
              Trending Produce from <span className="text-gradient-primary">Verified Farms</span>
            </h2>
          </div>
          <Link to="/marketplace">
            <Button variant="outline" className="rounded-full gap-2 border-primary/20 text-primary font-bold hover:bg-primary/5 px-8 h-12">
              Browse All Products <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featured.map((product) => (
            <div key={product.id} className="animate-fade-up">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
