import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";
import { useAllProducts } from "@/hooks/useProducts";
import { useOrderMutations } from "@/hooks/useOrders";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Star,
  MapPin,
  ArrowLeft,
  Truck,
  ShoppingCart,
  User,
  Package,
  Minus,
  Plus,
  Clock,
  Shield,
} from "lucide-react";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { data: products, isLoading } = useAllProducts();
  const { createOrder } = useOrderMutations();

  const productData = products?.find((p) => p.id === id);
  const product: any = productData ? {
    ...productData,
    image: productData.image_url,
    farmer: (productData as any).farmer?.full_name || "Unknown Farmer",
    location: productData.location || (productData as any).farmer?.location || "Unknown Location",
    farmerRating: (productData as any).farmer_rating || 4.5,
    farmerProducts: (productData as any).farmer_products || 1,
    farmerSince: (productData as any).farmer_since || "2023",
  } : null;

  const [quantity, setQuantity] = useState(1);
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 text-center py-32">
          <h1 className="text-3xl font-heading font-bold text-foreground mb-4">Product not found</h1>
          <Button onClick={() => navigate("/marketplace")}>Back to Marketplace</Button>
        </div>
        <Footer />
      </div>
    );
  }

  const minOrder = product.min_order || 1;
  const total = product.price * quantity;

  const handleOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast({
        title: "Login required",
        description: "Please login to place an order.",
        variant: "destructive",
      });
      navigate("/auth");
      return;
    }

    try {
      await createOrder.mutateAsync({
        buyer_id: user.id,
        total_amount: total,
        delivery_address: deliveryAddress,
        phone: phone,
        notes: note,
        items: [
          {
            product_id: product.id,
            quantity: quantity,
            unit_price: product.price,
          },
        ],
      });
      navigate("/marketplace");
    } catch (error) {
      // Error handled by mutation
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
            <Link to="/marketplace" className="hover:text-foreground transition-colors flex items-center gap-1">
              <ArrowLeft className="w-4 h-4" /> Marketplace
            </Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 xl:gap-16">
            {/* Product Image */}
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden border border-border bg-card aspect-square">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {!product.in_stock && (
                  <div className="absolute inset-0 bg-foreground/50 flex items-center justify-center">
                    <span className="bg-destructive text-destructive-foreground px-6 py-2 rounded-full text-lg font-semibold">
                      Out of Stock
                    </span>
                  </div>
                )}
                <span className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm text-foreground text-sm font-semibold px-4 py-1.5 rounded-full">
                  {product.category}
                </span>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: Shield, label: "Verified Seller" },
                  { icon: Truck, label: product.deliveryEstimate + " delivery" },
                  { icon: Package, label: "Quality Checked" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl bg-muted text-center">
                    <Icon className="w-5 h-5 text-primary" />
                    <span className="text-xs font-medium text-muted-foreground">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Product Info + Order Form */}
            <div className="space-y-8">
              {/* Header */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 fill-accent text-accent" />
                    <span className="font-semibold text-foreground">{product.rating}</span>
                  </div>
                  <span className="text-muted-foreground text-sm">· {product.category}</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-3">
                  {product.name}
                </h1>
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              </div>

              {/* Price */}
              <div className="flex items-end gap-3 pb-6 border-b border-border">
                <p className="text-4xl font-heading font-bold text-primary">
                  ₦{product.price.toLocaleString()}
                </p>
                <p className="text-muted-foreground pb-1">per {product.unit}</p>
              </div>

              {/* Farmer Profile Card */}
              <div className="flex items-center gap-4 p-5 rounded-xl bg-muted/50 border border-border">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <User className="w-7 h-7 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-heading font-bold text-foreground text-lg">{product.farmer}</p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {product.location}</span>
                    <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 fill-accent text-accent" /> {product.farmerRating}</span>
                    <span className="flex items-center gap-1"><Package className="w-3.5 h-3.5" /> {product.farmerProducts} products</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Since {product.farmerSince}</span>
                  </div>
                </div>
              </div>

              {/* Order Form */}
              <form onSubmit={handleOrder} className="space-y-5 p-6 rounded-2xl border-2 border-primary/20 bg-card">
                <h3 className="font-heading font-bold text-xl text-foreground">Place Order</h3>

                {/* Quantity */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Quantity <span className="text-muted-foreground font-normal">(min {minOrder})</span>
                  </label>
                  <div className="flex items-center gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(Math.max(minOrder, quantity - 1))}
                      disabled={quantity <= minOrder}
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="text-2xl font-bold text-foreground w-12 text-center">{quantity}</span>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                    <span className="text-muted-foreground text-sm ml-2">{product.unit}(s)</span>
                  </div>
                </div>

                {/* Delivery Address */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Delivery Address</label>
                  <Input
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Enter your full delivery address"
                    required
                  />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Phone Number</label>
                  <Input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 08012345678"
                    required
                  />
                </div>

                {/* Note */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Note to Farmer <span className="text-muted-foreground font-normal">(optional)</span>
                  </label>
                  <Textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Any special instructions..."
                    rows={3}
                  />
                </div>

                {/* Total + Submit */}
                <div className="pt-4 border-t border-border space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Total</span>
                    <span className="text-3xl font-heading font-bold text-primary">
                      ₦{total.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex gap-4">
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      className="flex-1 gap-2 rounded-full border-primary text-primary hover:bg-primary/5"
                      onClick={() => addToCart({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        unit: product.unit,
                        image_url: product.image,
                        farmer_id: product.farmer_id
                      }, quantity)}
                    >
                      <ShoppingCart className="w-5 h-5" />
                      Add to Cart
                    </Button>
                    <Button
                      type="submit"
                      variant="hero"
                      size="lg"
                      className="flex-1 gap-2 rounded-full shadow-lg shadow-primary/20"
                      disabled={!product.in_stock}
                    >
                      <ShoppingCart className="w-5 h-5" />
                      {product.in_stock ? "Buy Now" : "Out of Stock"}
                    </Button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProductDetail;
