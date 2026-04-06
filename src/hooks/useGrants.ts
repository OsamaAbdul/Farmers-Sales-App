import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

export interface GrantData {
  id: string;
  title: string;
  provider: string;
  amount: number;
  description: string;
  eligibility: string;
  deadline: string;
  category: string;
  status: string;
  created_at: string;
}

export interface GrantApplicationData {
  id: string;
  grant_id: string;
  user_id: string;
  status: string;
  notes: string | null;
  submitted_at: string;
  grant?: GrantData;
}

export const useAllGrants = (category?: string) => {
  return useQuery({
    queryKey: ["grants", category],
    queryFn: async () => {
      let query = supabase.from("grants").select("*").eq("status", "active");
      if (category && category !== "All") {
        query = query.eq("category", category);
      }
      const { data, error } = await query.order("deadline", { ascending: true });
      if (error) throw error;
      return data as GrantData[];
    },
  });
};

export const useMyGrantApplications = () => {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["my-grant-applications", user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("grant_applications")
        .select(`
          *,
          grant:grants(*)
        `)
        .eq("user_id", user.id)
        .order("submitted_at", { ascending: false });
      if (error) throw error;
      return data as GrantApplicationData[];
    },
    enabled: !!user,
  });
};

export const useGrantMutations = () => {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const { toast } = useToast();

  const submitApplication = useMutation({
    mutationFn: async ({ grant_id, notes }: { grant_id: string; notes: string }) => {
      if (!user) throw new Error("Not authenticated");
      
      // Check if already applied
      const { data: existing } = await supabase
        .from("grant_applications")
        .select("id")
        .eq("grant_id", grant_id)
        .eq("user_id", user.id)
        .single();
      
      if (existing) throw new Error("You have already applied for this grant.");

      const { data, error } = await supabase
        .from("grant_applications")
        .insert([{
          grant_id,
          user_id: user.id,
          notes,
          status: "pending"
        }])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-grant-applications"] });
      toast({ title: "Application Submitted", description: "Your grant application has been received." });
    },
    onError: (error: any) => {
      toast({
        title: "Submission Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  return { submitApplication };
};
