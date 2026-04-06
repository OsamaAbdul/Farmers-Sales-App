import { useState } from "react";
import { 
  ShoppingBag, 
  Search, 
  Package, 
  MapPin, 
  Calendar,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { useBuyerOrders, OrderData } from "@/hooks/useOrders";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";

const OrderRow = ({ order }: { order: any }) => {
  const [expanded, setExpanded] = useState(false);

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-500/10 text-yellow-600",
    processing: "bg-blue-500/10 text-blue-600",
    shipped: "bg-purple-500/10 text-purple-600",
    delivered: "bg-green-500/10 text-green-600",
    cancelled: "bg-destructive/10 text-destructive",
  };

  return (
    <>
      <TableRow className="cursor-pointer hover:bg-muted/50" onClick={() => setExpanded(!expanded)}>
        <TableCell>
          <div className="font-mono text-xs font-bold text-primary">#{order.id.slice(0, 8)}</div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
            <Calendar className="w-3 h-3" />
            {format(new Date(order.created_at), "MMM d, yyyy")}
          </div>
        </TableCell>
        <TableCell>
          <div className="text-sm font-bold text-foreground">
            {order.items.length} {order.items.length === 1 ? "Item" : "Items"}
          </div>
          <p className="text-xs text-muted-foreground truncate max-w-[200px]">
            {order.items.map((i: any) => i.product?.name).join(", ")}
          </p>
        </TableCell>
        <TableCell>
          <div className="font-bold text-foreground">₦{order.total_amount.toLocaleString()}</div>
        </TableCell>
        <TableCell>
          <Badge className={`${statusColors[order.status] || "bg-muted"} border-none capitalize`}>
            {order.status}
          </Badge>
        </TableCell>
        <TableCell className="text-right">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </Button>
        </TableCell>
      </TableRow>
      {expanded && (
        <TableRow className="bg-muted/30">
          <TableCell colSpan={5} className="p-0">
            <div className="p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" /> Delivery Information
                  </h4>
                  <div className="bg-background rounded-xl p-4 border border-border">
                    <p className="text-sm font-bold text-foreground mb-1">{order.phone}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{order.delivery_address}</p>
                    {order.notes && (
                      <div className="mt-3 pt-3 border-t border-border">
                        <p className="text-xs text-muted-foreground italic mb-1 uppercase font-bold tracking-tight">Note</p>
                        <p className="text-sm text-foreground">{order.notes}</p>
                      </div>
                    )}
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                    <Package className="w-4 h-4 text-primary" /> Items Purchased
                  </h4>
                  <div className="space-y-3">
                    {order.items.map((item: any) => (
                      <div key={item.id} className="flex gap-4 items-center justify-between p-3 rounded-xl bg-background border border-border">
                        <div className="flex gap-3 items-center">
                          <img 
                            src={item.product?.image_url} 
                            alt={item.product?.name} 
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <div>
                            <p className="text-sm font-bold text-foreground">{item.product?.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {item.quantity} x ₦{item.unit_price.toLocaleString()}
                            </p>
                          </div>
                        </div>
                        <div className="text-sm font-bold text-primary">
                          ₦{(item.quantity * item.unit_price).toLocaleString()}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </TableCell>
        </TableRow>
      )}
    </>
  );
};

const BuyerOrderHistory = () => {
  const { data: orders, isLoading } = useBuyerOrders();
  const [search, setSearch] = useState("");

  const filteredOrders = orders?.filter(o => 
    o.id.toLowerCase().includes(search.toLowerCase()) ||
    o.items.some((i: any) => i.product?.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-heading font-bold text-foreground">My Orders</h2>
          <p className="text-muted-foreground">Manage and track your agricultural purchases.</p>
        </div>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input 
          placeholder="Search by order ID or product..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10 h-10 rounded-full border-border bg-card"
        />
      </div>

      <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/30">
              <TableHead>Order Info</TableHead>
              <TableHead>Product Items</TableHead>
              <TableHead>Total Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-12">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                    <p className="text-sm font-bold text-muted-foreground">Loading your orders...</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : filteredOrders?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-20">
                  <div className="flex flex-col items-center gap-4 max-w-xs mx-auto">
                    <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                      <ShoppingBag className="w-8 h-8 text-muted-foreground opacity-50" />
                    </div>
                    <p className="text-xl font-heading font-bold text-foreground">No orders found</p>
                    <p className="text-sm text-muted-foreground text-center">
                      You haven't placed any orders yet. Visit the marketplace to explore fresh farm produce.
                    </p>
                    <Button 
                      variant="hero" 
                      size="sm" 
                      className="rounded-full px-6"
                      onClick={() => window.location.href = "/marketplace"}
                    >
                      Browse Marketplace
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filteredOrders?.map((order) => (
                <OrderRow key={order.id} order={order} />
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default BuyerOrderHistory;
