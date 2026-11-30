-- =========================================================================
-- OMNiGRC DEMO & WALKTHROUGH REQUEST MANAGEMENT MIGRATION
-- Target Database: Dedicated Blog / Admin Supabase Project
-- Instructions: Copy and paste this single SQL script into the Supabase SQL Editor
-- Fully idempotent and non-destructive
-- =========================================================================

-- 1. Ensure admin_users table exists for RLS subqueries
CREATE TABLE IF NOT EXISTS public.admin_users (
    user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS and define safe non-recursive policies on admin_users
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admin users can view admin users" ON public.admin_users;
CREATE POLICY "Admin users can view admin users"
    ON public.admin_users
    FOR SELECT
    TO authenticated
    USING (user_id = auth.uid());

DROP POLICY IF EXISTS "Service role full access on admin users" ON public.admin_users;
CREATE POLICY "Service role full access on admin users"
    ON public.admin_users
    FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

GRANT ALL ON TABLE public.admin_users TO service_role;
GRANT SELECT ON TABLE public.admin_users TO authenticated;

-- 2. Create demo_requests Table
CREATE TABLE IF NOT EXISTS public.demo_requests (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    company TEXT NOT NULL DEFAULT 'N/A',
    phone TEXT NULL,
    message TEXT NULL,
    request_type TEXT NOT NULL CHECK (request_type IN ('DEMO', 'WALKTHROUGH', 'CONTACT', 'NEWSLETTER')),
    source_page TEXT NOT NULL DEFAULT '/',
    status TEXT NOT NULL DEFAULT 'NEW' CHECK (status IN ('NEW', 'CONTACTED', 'CLOSED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Performance Indexes
CREATE INDEX IF NOT EXISTS idx_demo_requests_created_at ON public.demo_requests (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_demo_requests_status ON public.demo_requests (status);
CREATE INDEX IF NOT EXISTS idx_demo_requests_request_type ON public.demo_requests (request_type);
CREATE INDEX IF NOT EXISTS idx_demo_requests_email ON public.demo_requests (email);

-- 4. Automatic updated_at Timestamp Trigger
CREATE OR REPLACE FUNCTION public.handle_demo_requests_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_demo_requests_updated_at ON public.demo_requests;
CREATE TRIGGER trg_demo_requests_updated_at
    BEFORE UPDATE ON public.demo_requests
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_demo_requests_updated_at();

-- 5. Enable Row Level Security (RLS)
ALTER TABLE public.demo_requests ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if re-running migration
DROP POLICY IF EXISTS "Public visitors insert demo requests" ON public.demo_requests;
DROP POLICY IF EXISTS "Admin users select demo requests" ON public.demo_requests;
DROP POLICY IF EXISTS "Admin users update demo requests" ON public.demo_requests;
DROP POLICY IF EXISTS "Service role full access on demo requests" ON public.demo_requests;

-- 5a. PUBLIC INSERT POLICY:
-- Public visitors (anon & authenticated) can INSERT demo requests.
-- Public visitors are NOT permitted to SELECT, UPDATE, or DELETE requests.
CREATE POLICY "Public visitors insert demo requests"
    ON public.demo_requests
    FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

-- 5b. ADMIN SELECT POLICY:
-- Read access is strictly granted to authenticated users present in admin_users authorization table.
CREATE POLICY "Admin users select demo requests"
    ON public.demo_requests
    FOR SELECT
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.admin_users
            WHERE public.admin_users.user_id = auth.uid()
        )
    );

-- 5c. ADMIN UPDATE POLICY:
-- Status update access is strictly granted to authenticated users present in admin_users authorization table.
CREATE POLICY "Admin users update demo requests"
    ON public.demo_requests
    FOR UPDATE
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.admin_users
            WHERE public.admin_users.user_id = auth.uid()
        )
    )
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.admin_users
            WHERE public.admin_users.user_id = auth.uid()
        )
    );

-- 5d. SERVICE ROLE FULL ACCESS POLICY:
-- Administrative backend operations using service_role have full access
CREATE POLICY "Service role full access on demo requests"
    ON public.demo_requests
    FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- 6. Grant Table Permissions
GRANT ALL ON TABLE public.demo_requests TO service_role;
GRANT INSERT ON TABLE public.demo_requests TO anon, authenticated;
GRANT SELECT, UPDATE ON TABLE public.demo_requests TO authenticated;

-- 7. Reload PostgREST Schema Cache Immediately
NOTIFY pgrst, 'reload schema';

