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
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'partnership_enquiries' 
          AND policyname = 'Allow public anonymous partnership enquiry submissions'
    ) THEN
        CREATE POLICY "Allow public anonymous partnership enquiry submissions"
            ON public.partnership_enquiries
            FOR INSERT
            TO anon, authenticated
            WITH CHECK (true);
    END IF;
END $$;

-- Allow service role and authenticated administrative users full access
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'partnership_enquiries' 
          AND policyname = 'Allow service role full management of partnership enquiries'
    ) THEN
        CREATE POLICY "Allow service role full management of partnership enquiries"
            ON public.partnership_enquiries
            FOR ALL
            TO service_role
            USING (true)
            WITH CHECK (true);
    END IF;
END $$;

-- 5. Documentation Comments
COMMENT ON TABLE public.partnership_enquiries IS 'Lead intake and partnership application submissions for OMNiGRC partner ecosystem';
COMMENT ON COLUMN public.partnership_enquiries.partnership_type IS 'Category of partnership: Advisory, Technology, Channel, MSSP, or Other';
COMMENT ON COLUMN public.partnership_enquiries.customer_base IS 'Estimated number of customer organizations represented by the partner';
COMMENT ON COLUMN public.partnership_enquiries.status IS 'Pipeline status: NEW, IN_REVIEW, CONTACTED, QUALIFIED, CLOSED';

