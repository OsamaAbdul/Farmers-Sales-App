
-- Insert a dummy verified farmer profile
INSERT INTO auth.users (id, email)
VALUES ('00000000-0000-0000-0000-000000000000', 'system-farmer@farmfresh.com')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.profiles (user_id, full_name, avatar_url, location, phone)
VALUES ('00000000-0000-0000-0000-000000000000', 'Verified System Farmer', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop', 'Kaduna State, Nigeria', '+234 801 234 5678')
ON CONFLICT (user_id) DO NOTHING;

-- Insert sample products
INSERT INTO public.products (name, description, price, unit, image_url, category, farmer_id, location, rating, in_stock, min_order, delivery_estimate)
VALUES 
('Fresh Red Tomatoes', 'Perfectly ripe, succulent red tomatoes harvested from the fertile plains of Kaduna. Ideal for soups, stews, and salads.', 12500, 'basket', 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=800&h=600&fit=crop', 'Vegetables', '00000000-0000-0000-0000-000000000000', 'Kaduna, NG', 4.8, true, 2, '1-2 days'),
('Premium White Yam', 'Large, high-quality white yams (Dioscorea rotundata) known for their excellent taste and texture. Perfect for boiling, frying, or pounding.', 35000, 'set of 5', 'https://images.unsplash.com/photo-1591465001581-2c57a07a7a30?w=800&h=600&fit=crop', 'Roots & Tubers', '00000000-0000-0000-0000-000000000000', 'Benue, NG', 4.9, true, 1, '2-3 days'),
('Long Grain Parboiled Rice', 'Stone-free, high-quality long grain parboiled rice grown in the rice belts of Ebonyi. Excellent swelling capacity and taste.', 48000, '50kg bag', 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800&h=600&fit=crop', 'Grains', '00000000-0000-0000-0000-000000000000', 'Ebonyi, NG', 4.7, true, 1, '3-5 days'),
('Farm Fresh Eggs', 'Nutritious, high-protein eggs from healthy, grain-fed layers. Daily harvest ensures maximum freshness and shelf life.', 3200, 'crate (30 eggs)', 'https://images.unsplash.com/photo-1569288052389-dac9b0ac9eac?w=800&h=600&fit=crop', 'Livestock', '00000000-0000-0000-0000-000000000000', 'Ogun, NG', 4.6, true, 5, '1 day'),
('Sweet Organic Oranges', 'Juicy, sun-ripened organic oranges from the citrus orchards of Benue. Packed with Vitamin C and natural flavor.', 8500, 'bag', 'https://images.unsplash.com/photo-1547514701-42782101795e?w=800&h=600&fit=crop', 'Fruits', '00000000-0000-0000-0000-000000000000', 'Benue, NG', 4.5, true, 3, '2 days'),
('Dry Red Onions', 'High-quality dry red onions with a strong flavor and long shelf life. Essential for every Nigerian kitchen.', 18000, 'half bag', 'https://images.unsplash.com/photo-1618512496248-a07fe83aa830?w=800&h=600&fit=crop', 'Vegetables', '00000000-0000-0000-0000-000000000000', 'Kano, NG', 4.7, true, 1, '2-4 days');
