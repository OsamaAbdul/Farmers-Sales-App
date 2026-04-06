import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

export interface OrderData {
  id: string;
  buyer_id: string;
  total_amount: number;
  status: string;
  delivery_address: string;
  phone: string;
  notes: string | null;
  created_at: string;
  items?: OrderItemData[];
  buyer?: {
    full_name: string | null;
    avatar_url: string | null;
  };
}

export interface OrderItemData {
  id: string;
  order_id: string;
  product_id: string | null;
  quantity: number;
  unit_price: number;
  product?: {
    name: string;
    image_url: string | null;
  };
}

export const useFarmerOrders = () => {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["farmer-orders", user?.id],
    queryFn: async () => {
      if (!user) return [];
      
      // Fetch orders that contain products belonging to this farmer
      const { data, error } = await supabase
        .from("orders")
        .select(`
          *,
          buyer:profiles!orders_buyer_id_fkey(full_name, avatar_url),
          items:order_items(
            *,
            product:products(*)
          )
        `)
        .order("created_at", { ascending: false });

      if (error) throw error;

      // Filter orders to only include those where at least one item belongs to the farmer
      // and filter the items in each order to only show the ones belonging to the farmer
      return data
        .map((order: any) => ({
          ...order,
          items: order.items.filter((item: any) => item.product?.farmer_id === user.id)
        }))
        .filter((order: any) => order.items.length > 0);
    },
    enabled: !!user,
  });
};

export const useBuyerOrders = () => {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["buyer-orders", user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("orders")
        .select(`
          *,
          items:order_items(
            *,
            product:products(*)
          )
        `)
        .eq("buyer_id", user.id)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });
};

export const useOrderMutations = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const updateOrderStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { data, error } = await supabase
        .from("orders")
        .update({ status })
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["farmer-orders"] });
      queryClient.invalidateQueries({ queryKey: ["buyer-orders"] });
      toast({ title: "Success", description: "Order status updated." });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const createOrder = useMutation({
    mutationFn: async (order: {
      buyer_id: string;
      total_amount: number;
      delivery_address: string;
      phone: string;
      notes?: string;
      items: { product_id: string; quantity: number; unit_price: number }[];
    }) => {
      // 1. Create the order
      const { data: orderData, error: orderError } = await supabase
        .from("orders")
        .insert([{
          buyer_id: order.buyer_id,
          total_amount: order.total_amount,
          delivery_address: order.delivery_address,
          phone: order.phone,
          notes: order.notes,
          status: "pending"
        }])
        .select()
        .single();

      if (orderError) throw orderError;

      // 2. Create the order items
      const itemsToInsert = order.items.map(item => ({
        order_id: orderData.id,
        ...item
      }));

      const { error: itemsError } = await supabase
        .from("order_items")
        .insert(itemsToInsert);

      if (itemsError) throw itemsError;

      return orderData;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["buyer-orders"] });
      toast({ title: "Order Placed", description: "Your order has been submitted successfully." });
    },
    onError: (error: any) => {
      toast({
        title: "Order Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  return {
    updateOrderStatus,
    createOrder
  };
};
