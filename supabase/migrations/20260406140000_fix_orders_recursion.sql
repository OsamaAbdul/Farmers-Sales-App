
-- Helper function to check if a user is a farmer for any product in a given order
-- Uses SECURITY DEFINER to bypass RLS and break recursion
CREATE OR REPLACE FUNCTION public.is_order_farmer(_order_id UUID, _user_id UUID)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 
    FROM public.order_items oi
    JOIN public.products p ON oi.product_id = p.id
    WHERE oi.order_id = _order_id AND p.farmer_id = _user_id
  );
END;
$$;

-- Helper function to check if a user has access to a specific order item
CREATE OR REPLACE FUNCTION public.check_order_item_access(_order_id UUID, _product_id UUID, _user_id UUID)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.orders WHERE id = _order_id AND buyer_id = _user_id
  ) OR EXISTS (
    SELECT 1 FROM public.products WHERE id = _product_id AND farmer_id = _user_id
  );
END;
$$;

-- Drop problematic recursive policies
DROP POLICY IF EXISTS "Farmers can view orders for their products" ON public.orders;
DROP POLICY IF EXISTS "Viewable by linked order owners" ON public.order_items;

-- Re-implement Order Select Policy
CREATE POLICY "Farmers can view orders for their products" ON public.orders
  FOR SELECT USING (is_order_farmer(id, auth.uid()));

-- Re-implement Order Items Select Policy
CREATE POLICY "Viewable by linked order owners" ON public.order_items
  FOR SELECT USING (check_order_item_access(order_id, product_id, auth.uid()));
