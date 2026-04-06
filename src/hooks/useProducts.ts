import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

export interface ProductData {
  id?: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  image_url: string | null;
  category: string;
  farmer_id: string;
  location: string;
  in_stock: boolean;
  min_order: number;
  delivery_estimate: string;
}

export const useAllProducts = (category?: string) => {
  return useQuery({
    queryKey: ["products", category],
    queryFn: async () => {
      let query = supabase.from("products").select(`
        *,
        farmer:profiles(full_name, avatar_url, location)
      `);
      if (category && category !== "All") {
        query = query.eq("category", category);
      }
      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
  });
};

export const useFarmerProducts = () => {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["farmer-products", user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("farmer_id", user.id);
      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });
};

export const useProductMutations = () => {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const { toast } = useToast();

  const createProduct = useMutation({
    mutationFn: async (newProduct: Omit<ProductData, "id" | "farmer_id">) => {
      if (!user) throw new Error("Not authenticated");
      const { data, error } = await supabase
        .from("products")
        .insert([{ ...newProduct, farmer_id: user.id }])
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["farmer-products"] });
      toast({ title: "Success", description: "Product created successfully." });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const updateProduct = useMutation({
    mutationFn: async ({ id, ...updates }: Partial<ProductData> & { id: string }) => {
      const { data, error } = await supabase
        .from("products")
        .update(updates)
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["farmer-products"] });
      toast({ title: "Success", description: "Product updated successfully." });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const deleteProduct = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("products").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["farmer-products"] });
      toast({ title: "Success", description: "Product deleted successfully." });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  return {
    createProduct,
    updateProduct,
    deleteProduct,
  };
};
