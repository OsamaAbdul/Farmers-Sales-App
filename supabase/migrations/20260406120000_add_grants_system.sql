
-- Create grants table
CREATE TABLE public.grants (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  provider TEXT NOT NULL,
  amount NUMERIC NOT NULL,
  description TEXT NOT NULL,
  eligibility TEXT NOT NULL,
  deadline TIMESTAMP WITH TIME ZONE NOT NULL,
  category TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create grant applications table
CREATE TABLE public.grant_applications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  grant_id UUID NOT NULL REFERENCES public.grants(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending', -- pending, reviewed, approved, rejected
  notes TEXT,
  submitted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.grants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.grant_applications ENABLE ROW LEVEL SECURITY;

-- Grants Policies
CREATE POLICY "Grants are viewable by everyone" ON public.grants FOR SELECT USING (true);

-- Applications Policies
CREATE POLICY "Users can view their own grant applications" ON public.grant_applications
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can submit their own grant applications" ON public.grant_applications
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Sample Grants
INSERT INTO public.grants (title, provider, amount, description, eligibility, deadline, category)
VALUES 
('Smallholder Irrigation Support', 'Ministry of Agriculture', 500000, 'Support for purchasing solar-powered irrigation pumps and pipes.', 'Farmers with at least 2 hectares of land.', now() + interval '30 days', 'Equipment'),
('Pesticide Safety Fund', 'AgroCare NGO', 150000, 'Free training and provision of safety gear for chemical application.', 'All registered farmers.', now() + interval '15 days', 'Safety'),
('Poultry Expansion Grant', 'Global Farm Initiative', 1200000, 'Funding for expanding poultry housing and purchasing feed.', 'Poultry farmers with 2+ years of experience.', now() + interval '45 days', 'Livestock'),
('Organic Fertilizer Subsidy', 'State Agricultural Board', 200000, 'Discounted organic fertilizer for small-scale growers.', 'Small-scale farmers in Northern regions.', now() + interval '20 days', 'Inputs');
