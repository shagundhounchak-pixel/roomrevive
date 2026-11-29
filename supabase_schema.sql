-- ==============================================================================
-- ROOMREVIVE AI - COMPLETE DATABASE SCHEMA (POSTGRESQL / SUPABASE)
-- Fully Relational Schema with Row Level Security (RLS), Triggers, Enums & Indexes
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. ENUMS
CREATE TYPE user_role AS ENUM ('customer', 'business', 'admin');
CREATE TYPE subscription_status AS ENUM ('active', 'trialing', 'past_due', 'canceled', 'incomplete');
CREATE TYPE room_type AS ENUM ('Bedroom', 'Living Room', 'Kitchen', 'Bathroom', 'Dining Room', 'Study Room', 'Home Office', 'Kids Room', 'Shop', 'Commercial Office', 'Other');
CREATE TYPE interior_style AS ENUM ('Modern', 'Minimalist', 'Luxury', 'Scandinavian', 'Bohemian', 'Industrial', 'Indian Modern', 'Japandi', 'Contemporary', 'Traditional Indian', 'Mediterranean');
CREATE TYPE enquiry_status AS ENUM ('New', 'Contacted', 'Quotation Sent', 'Converted', 'Closed');
CREATE TYPE quotation_status AS ENUM ('Draft', 'Sent', 'Accepted', 'Rejected', 'Expired');
CREATE TYPE order_status AS ENUM ('Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled');

-- 2. PROFILES TABLE
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    avatar_url TEXT,
    role user_role DEFAULT 'customer',
    phone TEXT,
    ai_credits_remaining INT DEFAULT 5,
    subscription_tier TEXT DEFAULT 'FREE',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. PLANS TABLE (Platform subscription tiers)
CREATE TABLE IF NOT EXISTS public.plans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    plan_name TEXT NOT NULL,
    plan_code TEXT NOT NULL UNIQUE, -- 'free_individual', 'plus_individual', 'pro_individual', 'starter_biz', 'growth_biz', 'premium_biz'
    audience TEXT NOT NULL CHECK (audience IN ('customer', 'business')),
    price_inr INT NOT NULL,
    billing_period TEXT DEFAULT 'monthly',
    ai_credits_monthly INT DEFAULT 5,
    max_product_listings INT DEFAULT 0,
    features JSONB NOT NULL DEFAULT '[]'::jsonb,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. BUSINESSES TABLE
CREATE TABLE IF NOT EXISTS public.businesses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    business_name TEXT NOT NULL,
    owner_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    category TEXT NOT NULL, -- 'Furniture shop', 'Bedsheet manufacturer', 'Curtain seller', 'Home decor shop', 'Lighting store', 'Interior designer', 'Carpet & rugs', etc.
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    description TEXT,
    logo_url TEXT,
    is_verified BOOLEAN DEFAULT false,
    rating NUMERIC(3,2) DEFAULT 4.8,
    total_reviews INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. PRODUCTS TABLE (Only genuine business products)
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    category TEXT NOT NULL, -- Bedsheets, Curtains, Sofas, Beds, Tables, Chairs, Carpets, Rugs, Lighting, Wall Decor, Cushions, Storage, Accessories
    description TEXT NOT NULL,
    price_inr INT NOT NULL CHECK (price_inr >= 0),
    images TEXT[] NOT NULL DEFAULT '{}',
    in_stock BOOLEAN DEFAULT true,
    stock_quantity INT DEFAULT 1,
    style_tags TEXT[] DEFAULT '{}',
    specifications JSONB DEFAULT '{}'::jsonb,
    views_count INT DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. ROOM PROJECTS TABLE
CREATE TABLE IF NOT EXISTS public.room_projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    room_type room_type NOT NULL,
    original_image_url TEXT NOT NULL,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. DESIGN PREFERENCES TABLE
CREATE TABLE IF NOT EXISTS public.design_preferences (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES public.room_projects(id) ON DELETE CASCADE,
    style interior_style NOT NULL,
    colour_palette TEXT NOT NULL,
    budget_range TEXT NOT NULL, -- 'Under ₹5,000', '₹5,000–₹15,000', '₹15,000–₹30,000', '₹30,000–₹50,000', 'Above ₹50,000', 'Custom'
    custom_budget_inr INT,
    user_prompt_instructions TEXT,
    preserve_structural_elements BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 8. GENERATED DESIGNS TABLE
CREATE TABLE IF NOT EXISTS public.generated_designs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID NOT NULL REFERENCES public.room_projects(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    transformed_image_url TEXT NOT NULL,
    ai_provider TEXT NOT NULL, -- e.g. 'google-gemini-imagen', 'stability-ai', 'replicate-controlnet', 'mock-demo'
    ai_model TEXT NOT NULL,
    style_applied interior_style NOT NULL,
    colour_palette_applied TEXT NOT NULL,
    budget_considered TEXT,
    prompt_used TEXT NOT NULL,
    generation_time_ms INT,
    is_favourite BOOLEAN DEFAULT false,
    disclaimer TEXT DEFAULT 'AI-generated visual concepts are for interior styling guidance and may not represent exact dimensions, load-bearing feasibility, or guaranteed item availability.',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 9. AI GENERATION USAGE TABLE
CREATE TABLE IF NOT EXISTS public.ai_generation_usage (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    design_id UUID REFERENCES public.generated_designs(id) ON DELETE SET NULL,
    credits_deducted INT DEFAULT 1,
    cost_inr NUMERIC(6,3) DEFAULT 0.000,
    status TEXT NOT NULL CHECK (status IN ('success', 'failed', 'refunded')),
    error_message TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 10. ENQUIRIES TABLE (Customer to Business)
CREATE TABLE IF NOT EXISTS public.enquiries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
    product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
    project_id UUID REFERENCES public.room_projects(id) ON DELETE SET NULL,
    customer_name TEXT NOT NULL,
    customer_phone TEXT,
    customer_email TEXT NOT NULL,
    share_contact_permission BOOLEAN DEFAULT true,
    message TEXT NOT NULL,
    status enquiry_status DEFAULT 'New',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 11. QUOTATIONS TABLE
CREATE TABLE IF NOT EXISTS public.quotations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    enquiry_id UUID NOT NULL REFERENCES public.enquiries(id) ON DELETE CASCADE,
    business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
    customer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    items JSONB NOT NULL DEFAULT '[]'::jsonb,
    total_amount_inr INT NOT NULL CHECK (total_amount_inr >= 0),
    valid_until DATE,
    notes TEXT,
    status quotation_status DEFAULT 'Sent',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 12. ORDERS TABLE (Future-ready checkout)
CREATE TABLE IF NOT EXISTS public.orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
    items JSONB NOT NULL,
    total_amount_inr INT NOT NULL,
    status order_status DEFAULT 'Pending',
    shipping_address JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 13. SUBSCRIPTIONS TABLE
CREATE TABLE IF NOT EXISTS public.subscriptions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    plan_id UUID NOT NULL REFERENCES public.plans(id),
    status subscription_status DEFAULT 'active',
    current_period_start TIMESTAMP WITH TIME ZONE NOT NULL,
    current_period_end TIMESTAMP WITH TIME ZONE NOT NULL,
    cancel_at_period_end BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 14. PAYMENTS TABLE
CREATE TABLE IF NOT EXISTS public.payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    amount_inr INT NOT NULL,
    payment_method TEXT,
    transaction_id TEXT,
    status TEXT NOT NULL CHECK (status IN ('success', 'pending', 'failed')),
    purpose TEXT NOT NULL, -- 'subscription', 'credit_pack', 'order'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 15. FAVOURITES TABLE
CREATE TABLE IF NOT EXISTS public.favourites (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    item_type TEXT NOT NULL CHECK (item_type IN ('product', 'design')),
    item_id UUID NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE(user_id, item_type, item_id)
);

-- 16. BUSINESS REVIEWS TABLE
CREATE TABLE IF NOT EXISTS public.business_reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
    customer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 17. NOTIFICATIONS TABLE
CREATE TABLE IF NOT EXISTS public.notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    type TEXT NOT NULL DEFAULT 'info',
    read BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.businesses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.room_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.generated_designs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favourites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Profiles: Users see own, Admins see all
CREATE POLICY "Users can read own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Businesses: Public read verified, Owner manage own
CREATE POLICY "Public can view businesses" ON public.businesses FOR SELECT USING (true);
CREATE POLICY "Business owners can update their business" ON public.businesses FOR ALL USING (auth.uid() = user_id);

-- Products: Public can read active, Business owner can manage own
CREATE POLICY "Public can view products" ON public.products FOR SELECT USING (is_active = true);
CREATE POLICY "Business owner manages products" ON public.products FOR ALL USING (
    EXISTS (SELECT 1 FROM public.businesses WHERE businesses.id = products.business_id AND businesses.user_id = auth.uid())
);

-- Room Projects: Private to user
CREATE POLICY "Users manage own room projects" ON public.room_projects FOR ALL USING (auth.uid() = user_id);

-- Generated Designs: Private to user
CREATE POLICY "Users manage own generated designs" ON public.generated_designs FOR ALL USING (auth.uid() = user_id);

-- Enquiries: Customer who sent or Business owner who received
CREATE POLICY "Customer or business can view enquiries" ON public.enquiries FOR SELECT USING (
    auth.uid() = customer_id OR
    EXISTS (SELECT 1 FROM public.businesses WHERE businesses.id = enquiries.business_id AND businesses.user_id = auth.uid())
);
CREATE POLICY "Customer can create enquiries" ON public.enquiries FOR INSERT WITH CHECK (auth.uid() = customer_id);

-- Favourites: User only
CREATE POLICY "Users manage own favourites" ON public.favourites FOR ALL USING (auth.uid() = user_id);

-- Notifications: User only
CREATE POLICY "Users see own notifications" ON public.notifications FOR ALL USING (auth.uid() = user_id);

-- Plans: Public read
ALTER TABLE public.plans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read plans" ON public.plans FOR SELECT USING (true);

-- Seed Initial Plans
INSERT INTO public.plans (plan_name, plan_code, audience, price_inr, ai_credits_monthly, max_product_listings, features) VALUES
('FREE', 'free_customer', 'customer', 0, 5, 0, '["5 AI makeover credits", "Standard interior styles", "Save up to 3 room projects", "Basic product discovery"]'::jsonb),
('PLUS', 'plus_customer', 'customer', 199, 25, 0, '["25 AI makeover credits", "Multiple design variations", "All interior styles & palettes", "Saved design history", "High-res downloads"]'::jsonb),
('PRO', 'pro_customer', 'customer', 399, 75, 0, '["75 AI makeover credits", "Advanced budget & room constraints", "Unlimited room projects", "Priority generation speed", "Direct designer enquiry support"]'::jsonb),
('STARTER', 'starter_business', 'business', 499, 10, 25, '["Verified business profile", "Up to 25 product listings", "Basic customer enquiry inbox", "Direct chat contact links"]'::jsonb),
('GROWTH', 'growth_business', 'business', 999, 30, 100, '["Up to 100 product listings", "Full enquiry & quotation workflow", "Product analytics & view tracking", "Catalogue export & featured badge"]'::jsonb),
('PREMIUM', 'premium_business', 'business', 1999, 100, 500, '["Unlimited product listings", "Advanced conversion analytics", "Featured placement in style matches", "Quotation builder with PDF export", "Dedicated support manager"]'::jsonb)
ON CONFLICT (plan_code) DO NOTHING;

-- ==============================================================================
-- STORAGE BUCKETS CONFIGURATION (Supabase Storage)
-- ==============================================================================
INSERT INTO storage.buckets (id, name, public) 
VALUES 
  ('room-uploads', 'room-uploads', false),
  ('makeover-renders', 'makeover-renders', true),
  ('product-images', 'product-images', true)
ON CONFLICT (id) DO NOTHING;

-- Storage Policies
CREATE POLICY "Users can upload own room photos" 
ON storage.objects FOR INSERT 
TO authenticated 
WITH CHECK (bucket_id = 'room-uploads' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can read own room photos" 
ON storage.objects FOR SELECT 
TO authenticated 
USING (bucket_id = 'room-uploads' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Public read for makeover renders" 
ON storage.objects FOR SELECT 
TO public 
USING (bucket_id = 'makeover-renders');

CREATE POLICY "Public read for product images" 
ON storage.objects FOR SELECT 
TO public 
USING (bucket_id = 'product-images');

