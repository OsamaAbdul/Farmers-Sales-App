import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { useOrderMutations } from "@/hooks/useOrders";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Trash2, 
  Minus, 
  Plus, 
  ShoppingBag, 
  ArrowRight, 
  ChevronLeft,
  Truck,
  ShieldCheck,
  CreditCard
} from "lucide-react";
import { useState } from "react";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const { createOrder } = useOrderMutations();
  const navigate = useNavigate();

  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      navigate("/auth", { state: { from: "/cart" } });
      return;
    }

    try {
      await createOrder.mutateAsync({
        buyer_id: user.id,
        total_amount: cartTotal,
        delivery_address: deliveryAddress,
        phone: phone,
        notes: notes,
        items: cart.map(item => ({
          product_id: item.id,
          quantity: item.quantity,
          unit_price: item.price
        }))
      });
      clearCart();
      navigate("/dashboard/my-orders");
    } catch (error) {
      // Error handled by mutation
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 pt-32 pb-20 text-center">
          <div className="max-w-md mx-auto space-y-6">
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto">
              <ShoppingBag className="w-12 h-12 text-muted-foreground" />
            </div>
            <h1 className="text-3xl font-heading font-bold text-foreground">Your cart is empty</h1>
            <p className="text-muted-foreground">
              Looks like you haven't added any fresh farm produce to your cart yet.
            </p>
            <Link to="/marketplace">
              <Button size="lg" className="rounded-full px-8 gap-2">
                Start Shopping <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 pt-24 pb-20">
        <div className="flex items-center gap-2 mb-8">
          <Link to="/marketplace" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 text-sm font-medium">
            <ChevronLeft className="w-4 h-4" /> Back to Marketplace
          </Link>
        </div>

        <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-8">
          Shopping <span className="text-gradient-primary">Cart</span>
        </h1>

        <div className="grid lg:grid-cols-12 gap-10">
          {/* Cart Items */}
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-2xl border border-border bg-card overflow-hidden">
              <div className="p-6 border-b border-border bg-muted/30">
                <div className="grid grid-cols-12 text-sm font-bold text-muted-foreground uppercase tracking-wider">
                  <div className="col-span-6">Product</div>
                  <div className="col-span-3 text-center">Quantity</div>
                  <div className="col-span-3 text-right">Subtotal</div>
                </div>
              </div>
              <div className="divide-y divide-border">
                {cart.map((item) => (
                  <div key={item.id} className="p-6 grid grid-cols-12 items-center gap-4">
                    <div className="col-span-6 flex items-center gap-4">
                      <div className="w-16 h-16 rounded-lg bg-muted overflow-hidden border border-border shrink-0">
                        {item.image_url ? (
                          <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <ShoppingBag className="w-6 h-6 text-muted-foreground" />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-bold text-foreground truncate">{item.name}</h3>
                        <p className="text-sm text-muted-foreground font-medium">
                          ₦{item.price.toLocaleString()} / {item.unit}
                        </p>
                      </div>
                    </div>
                    <div className="col-span-3 flex flex-col items-center gap-2">
                      <div className="flex items-center gap-3 bg-muted/50 rounded-full p-1 border border-border">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="w-8 h-8 rounded-full"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="font-bold w-4 text-center">{item.quantity}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="w-8 h-8 rounded-full"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-xs text-destructive hover:underline flex items-center gap-1"
                      >
                        <Trash2 className="w-3 h-3" /> Remove
                      </button>
                    </div>
                    <div className="col-span-3 text-right font-heading font-bold text-lg text-foreground">
                      ₦{(item.price * item.quantity).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card">
                <Truck className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-sm font-bold text-foreground">Fast Delivery</p>
                  <p className="text-xs text-muted-foreground">Direct from farm to you</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card">
                <ShieldCheck className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-sm font-bold text-foreground">Secure Payment</p>
                  <p className="text-xs text-muted-foreground">Safe & encrypted</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card">
                <CreditCard className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-sm font-bold text-foreground">Quality Guarantee</p>
                  <p className="text-xs text-muted-foreground">100% fresh produce</p>
                </div>
              </div>
            </div>
          </div>

          {/* Summary / Checkout */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-2xl border-2 border-primary/20 bg-card p-6 shadow-xl shadow-primary/5">
                <h2 className="text-xl font-heading font-bold text-foreground mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span className="text-foreground font-medium">₦{cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Delivery</span>
                    <span className="text-primary font-medium">Calculated at next step</span>
                  </div>
                  <div className="pt-4 border-t border-border flex justify-between items-end">
                    <span className="text-lg font-bold text-foreground">Total</span>
                    <span className="text-3xl font-heading font-bold text-primary">
                      ₦{cartTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                {!isCheckingOut ? (
                  <Button 
                    className="w-full h-14 rounded-full text-lg font-bold gap-2 shadow-lg shadow-primary/20"
                    onClick={() => {
                      if (!user) {
                        navigate("/auth", { state: { from: "/cart" } });
                      } else {
                        setIsCheckingOut(true);
                      }
                    }}
                  >
                    {user ? "Proceed to Checkout" : "Login to Checkout"} <ArrowRight className="w-5 h-5" />
                  </Button>
                ) : (
                  <form onSubmit={handleCheckout} className="space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-foreground">Delivery Address</label>
                      <Input 
                        placeholder="Your full address..." 
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-foreground">Phone Number</label>
                      <Input 
                        placeholder="e.g. 08012345678" 
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-foreground">Special Instructions (Optional)</label>
                      <Textarea 
                        placeholder="Add a note to the farmer..." 
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        rows={2}
                      />
                    </div>
                    <div className="pt-4 flex gap-3">
                      <Button 
                        type="button" 
                        variant="ghost" 
                        className="flex-1 rounded-full"
                        onClick={() => setIsCheckingOut(false)}
                      >
                        Cancel
                      </Button>
                      <Button 
                        type="submit" 
                        className="flex-[2] rounded-full font-bold shadow-lg shadow-primary/20"
                      >
                        Confirm Order
                      </Button>
                    </div>
                  </form>
                )}
                
                <p className="mt-4 text-center text-[10px] text-muted-foreground px-4">
                  By completing your purchase you agree to our Terms of Service and Privacy Policy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Cart;
