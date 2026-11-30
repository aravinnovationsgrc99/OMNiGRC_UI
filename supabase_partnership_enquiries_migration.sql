-- =========================================================================
-- OMNiGRC PARTNERSHIP ENQUIRIES SCHEMA MIGRATION
-- Creates public.partnership_enquiries table with RLS and analytics indexes
-- Fully idempotent and safe to run in any Supabase PostgreSQL instance
-- =========================================================================

-- 1. Create Partnership Enquiries Table
CREATE TABLE IF NOT EXISTS public.partnership_enquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    business_email TEXT NOT NULL,
    company_name TEXT NOT NULL,
    job_title TEXT NOT NULL,
    country TEXT NOT NULL,
    partnership_type TEXT NOT NULL,
    company_website TEXT NULL,
    customer_base TEXT NULL,
    partnership_interest TEXT NULL,
    additional_message TEXT NULL,
    status TEXT NOT NULL DEFAULT 'NEW',
    -- Google Ads & Campaign Attribution
    utm_source TEXT NULL,
    utm_medium TEXT NULL,
    utm_campaign TEXT NULL,
    utm_term TEXT NULL,
    utm_content TEXT NULL,
    gclid TEXT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Performance & Filter Indexes
CREATE INDEX IF NOT EXISTS idx_partnership_enquiries_created_at 
    ON public.partnership_enquiries (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_partnership_enquiries_status 
    ON public.partnership_enquiries (status);

CREATE INDEX IF NOT EXISTS idx_partnership_enquiries_type 
    ON public.partnership_enquiries (partnership_type);

CREATE INDEX IF NOT EXISTS idx_partnership_enquiries_email 
    ON public.partnership_enquiries (business_email);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE public.partnership_enquiries ENABLE ROW LEVEL SECURITY;

-- 4. RLS Policies
-- Allow anonymous public submissions (Insert Only)
DROP POLICY IF EXISTS "Allow public anonymous partnership enquiry submissions" ON public.partnership_enquiries;
CREATE POLICY "Allow public anonymous partnership enquiry submissions"
    ON public.partnership_enquiries
    FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

-- Allow authenticated admin users to read partnership enquiries
DROP POLICY IF EXISTS "Admin users select partnership enquiries" ON public.partnership_enquiries;
CREATE POLICY "Admin users select partnership enquiries"
    ON public.partnership_enquiries
    FOR SELECT
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.admin_users
            WHERE public.admin_users.user_id = auth.uid()
        )
    );

-- Allow authenticated admin users to update partnership enquiries (status, notes)
DROP POLICY IF EXISTS "Admin users update partnership enquiries" ON public.partnership_enquiries;
CREATE POLICY "Admin users update partnership enquiries"
    ON public.partnership_enquiries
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

-- Allow service role full management of partnership enquiries
DROP POLICY IF EXISTS "Allow service role full management of partnership enquiries" ON public.partnership_enquiries;
CREATE POLICY "Allow service role full management of partnership enquiries"
    ON public.partnership_enquiries
    FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- 5. Automatic updated_at Timestamp Trigger
CREATE OR REPLACE FUNCTION public.handle_partnership_enquiries_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_partnership_enquiries_updated_at ON public.partnership_enquiries;
CREATE TRIGGER trg_partnership_enquiries_updated_at
    BEFORE UPDATE ON public.partnership_enquiries
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_partnership_enquiries_updated_at();

-- 6. Grant Table Permissions
GRANT ALL ON TABLE public.partnership_enquiries TO service_role;
GRANT INSERT ON TABLE public.partnership_enquiries TO anon, authenticated;
GRANT SELECT, UPDATE ON TABLE public.partnership_enquiries TO authenticated;

-- 7. Documentation Comments
COMMENT ON TABLE public.partnership_enquiries IS 'Lead intake and partnership application submissions for OMNiGRC partner ecosystem';
COMMENT ON COLUMN public.partnership_enquiries.partnership_type IS 'Category of partnership: Advisory, Technology, Channel, MSSP, or Other';
COMMENT ON COLUMN public.partnership_enquiries.customer_base IS 'Estimated number of customer organizations represented by the partner';
COMMENT ON COLUMN public.partnership_enquiries.status IS 'Pipeline status: NEW, IN_REVIEW, CONTACTED, QUALIFIED, CLOSED';

-- 8. Reload PostgREST Schema Cache Immediately
NOTIFY pgrst, 'reload schema';


