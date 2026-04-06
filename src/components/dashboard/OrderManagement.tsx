import { useState } from "react";
import { 
  Search, 
  ShoppingBag, 
  ChevronDown, 
  ChevronUp, 
  Clock, 
  User, 
  MapPin, 
  Phone 
} from "lucide-react";
import { useFarmerOrders, useOrderMutations } from "@/hooks/useOrders";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { format } from "date-fns";

const OrderItem = ({ item }: { item: any }) => (
  <div className="flex items-center gap-4 py-3 border-b border-border last:border-0">
    <div className="w-12 h-12 rounded-lg bg-muted overflow-hidden border border-border flex items-center justify-center shrink-0">
      {item.product?.image_url ? (
        <img src={item.product.image_url} alt={item.product.name} className="w-full h-full object-cover" />
      ) : (
        <ShoppingBag className="w-6 h-6 text-muted-foreground" />
      )}
    </div>
    <div className="flex-1 min-w-0">
      <p className="font-medium text-foreground truncate">{item.product?.name || "Deleted Product"}</p>
      <p className="text-sm text-muted-foreground">Qty: {item.quantity} x ₦{item.unit_price.toLocaleString()}</p>
    </div>
    <div className="font-bold text-foreground shrink-0">
      ₦{(item.quantity * item.unit_price).toLocaleString()}
    </div>
  </div>
);

const OrderCard = ({ order, onStatusUpdate }: { order: any; onStatusUpdate: (id: string, status: string) => void }) => {
  const [expanded, setExpanded] = useState(false);

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-500/10 text-yellow-600",
    processing: "bg-blue-500/10 text-blue-600",
    shipped: "bg-purple-500/10 text-purple-600",
    delivered: "bg-green-500/10 text-green-600",
    cancelled: "bg-destructive/10 text-destructive",
  };

  return (
    <Card className="border-border bg-card hover:border-primary/20 transition-all duration-300">
      <CardHeader className="flex flex-row items-center justify-between py-4 space-y-0">
        <div className="space-y-1">
          <CardTitle className="text-lg font-heading font-bold flex items-center gap-2">
            Order #{order.id.slice(0, 8)}
            <Badge className={`${statusColors[order.status] || "bg-muted"} border-none capitalize`}>
              {order.status}
            </Badge>
          </CardTitle>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            {format(new Date(order.created_at), "MMM d, yyyy · p")}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Select 
            defaultValue={order.status} 
            onValueChange={(val) => onStatusUpdate(order.id, val)}
          >
            <SelectTrigger className="w-[140px] h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="processing">Processing</SelectItem>
              <SelectItem value="shipped">Shipped</SelectItem>
              <SelectItem value="delivered">Delivered</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="pb-4">
        <div className="grid md:grid-cols-2 gap-4 text-sm mb-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <User className="w-4 h-4" />
              <span className="font-medium text-foreground">{order.buyer?.full_name || "Unknown Buyer"}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="w-4 h-4" />
              <span className="font-medium text-foreground">{order.phone}</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-start gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4 mt-0.5" />
              <span className="font-medium text-foreground">{order.delivery_address}</span>
            </div>
          </div>
        </div>

        {expanded && (
          <div className="border-t border-border mt-4 pt-4 space-y-2">
            <h4 className="font-bold text-sm text-muted-foreground uppercase tracking-wider">Order Items</h4>
            {order.items.map((item: any) => (
              <OrderItem key={item.id} item={item} />
            ))}
            {order.notes && (
              <div className="mt-4 p-3 rounded-lg bg-muted/50 border border-border">
                <p className="text-xs font-bold text-muted-foreground uppercase mb-1">Customer Note:</p>
                <p className="text-sm italic">{order.notes}</p>
              </div>
            )}
          </div>
        )}

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
          <span className="font-medium text-muted-foreground">Total Revenue</span>
          <span className="text-xl font-heading font-bold text-primary">
            ₦{order.items.reduce((acc: number, item: any) => acc + (item.quantity * item.unit_price), 0).toLocaleString()}
          </span>
        </div>
      </CardContent>
    </Card>
  );
};

const OrderManagement = () => {
  const { data: orders, isLoading } = useFarmerOrders();
  const { updateOrderStatus } = useOrderMutations();
  const [search, setSearch] = useState("");

  const filteredOrders = orders?.filter(o => 
    o.id.toLowerCase().includes(search.toLowerCase()) ||
    o.buyer?.full_name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-heading font-bold text-foreground">Order Management</h2>
          <p className="text-muted-foreground">Track and manage received orders from customers.</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input 
          placeholder="Search order ID or customer name..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {isLoading ? (
          <p className="text-center py-10 text-muted-foreground">Loading orders...</p>
        ) : filteredOrders?.length === 0 ? (
          <div className="text-center py-20 bg-card rounded-xl border border-border">
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-6 h-6 text-muted-foreground" />
            </div>
            <p className="text-lg font-medium">No orders found</p>
            <p className="text-sm text-muted-foreground">When customers purchase your products, they will appear here.</p>
          </div>
        ) : (
          filteredOrders?.map((order) => (
            <OrderCard 
              key={order.id} 
              order={order} 
              onStatusUpdate={(id, status) => updateOrderStatus.mutate({ id, status })}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default OrderManagement;
