-- =========================================================================
-- OMNiGRC MULTILINGUAL PREFERENCE PERSISTENCE MIGRATION
-- Stores user & organization preferred_locale for cross-device persistence.
-- =========================================================================

CREATE TABLE IF NOT EXISTS user_locale_preferences (
  user_id UUID PRIMARY KEY,
  org_id UUID NULL,
  preferred_locale TEXT NOT NULL DEFAULT 'en'
    CHECK (preferred_locale IN ('en', 'hi', 'ar', 'fr', 'es', 'nl', 'ga', 'pl')),
  org_default_locale TEXT NULL
    CHECK (org_default_locale IS NULL OR org_default_locale IN ('en', 'hi', 'ar', 'fr', 'es', 'nl', 'ga', 'pl')),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_user_locale_preferences_org
  ON user_locale_preferences (org_id);
