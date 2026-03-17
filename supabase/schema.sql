-- =============================================================================
-- Biocultural PM — Complete Supabase Schema
-- =============================================================================

-- Enable extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================================================
-- ENUMS
-- =============================================================================

CREATE TYPE user_role AS ENUM ('coordinator', 'community_monitor', 'executive');

CREATE TYPE community_status AS ENUM ('prospect', 'onboarding', 'active', 'paused');

CREATE TYPE crediting_period_status AS ENUM ('active', 'closed', 'verified');

CREATE TYPE monitoring_report_status AS ENUM ('draft', 'submitted', 'verified');

CREATE TYPE transaction_type AS ENUM ('distributed_wallet', 'retired_custodially', 'listed_for_sale', 'sold');

CREATE TYPE payment_method AS ENUM ('stripe', 'web3', 'wire', 'invoice');

CREATE TYPE governance_record_type AS ENUM (
  'decision', 'legal_agreement', 'retrospective', 'action_item',
  'meeting_note', 'methodology_update', 'grant_update'
);

CREATE TYPE governance_status AS ENUM ('open', 'in_progress', 'resolved', 'deferred');

CREATE TYPE priority AS ENUM ('high', 'medium', 'low');

CREATE TYPE onboarding_stage AS ENUM (
  'prospect', 'initial_contact', 'fpic_process', 'plan_de_vida_review',
  'territory_mapping', 'baseline_assessment', 'methodology_adaptation',
  'legal_agreement', 'registry_registration', 'first_monitoring', 'credit_ready'
);

CREATE TYPE investment_category AS ENUM (
  'infrastructure', 'education', 'food_security', 'ecotourism',
  'monitoring_equipment', 'reforestation', 'administration_governance',
  'health', 'cultural_programs'
);

CREATE TYPE investment_status AS ENUM ('planned', 'approved', 'in_progress', 'completed');

CREATE TYPE doc_type AS ENUM (
  'monitoring_report', 'legal_agreement', 'methodology',
  'meeting_minutes', 'grant_doc', 'other'
);

-- =============================================================================
-- TABLES
-- =============================================================================

-- Communities (created first since user_profiles references it)
CREATE TABLE communities (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name_en       text NOT NULL,
  name_es       text NOT NULL,
  nation        text NOT NULL,
  country       text NOT NULL DEFAULT 'Ecuador',
  status        community_status NOT NULL DEFAULT 'prospect',
  territory_ha  numeric,
  project_start date,
  coordinator_id uuid, -- FK added after user_profiles exists
  notes         text,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);

-- User profiles
CREATE TABLE user_profiles (
  id                  uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email               text NOT NULL UNIQUE,
  full_name           text NOT NULL,
  role                user_role NOT NULL DEFAULT 'community_monitor',
  community_id        uuid REFERENCES communities(id) ON DELETE SET NULL,
  language_preference text NOT NULL DEFAULT 'en',
  is_admin            boolean NOT NULL DEFAULT false,
  created_at          timestamptz NOT NULL DEFAULT now()
);

-- Now add the FK from communities.coordinator_id -> user_profiles
ALTER TABLE communities
  ADD CONSTRAINT fk_communities_coordinator
  FOREIGN KEY (coordinator_id) REFERENCES user_profiles(id) ON DELETE SET NULL;

-- Crediting periods
CREATE TABLE crediting_periods (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  community_id  uuid NOT NULL REFERENCES communities(id) ON DELETE CASCADE,
  period_label  text NOT NULL,
  start_date    date NOT NULL,
  end_date      date NOT NULL,
  status        crediting_period_status NOT NULL DEFAULT 'active',
  created_at    timestamptz NOT NULL DEFAULT now()
);

-- Monitoring reports
CREATE TABLE monitoring_reports (
  id                    uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  community_id          uuid NOT NULL REFERENCES communities(id) ON DELETE CASCADE,
  crediting_period_id   uuid NOT NULL REFERENCES crediting_periods(id) ON DELETE CASCADE,
  report_date           date NOT NULL,
  version               text,
  prepared_by           text[] DEFAULT '{}',
  habitat_area_ha       numeric,
  consolidated_area_ha  numeric,
  property_area_ha      numeric,
  -- Umbrella Species Health (USH) scores
  pa_score              numeric,
  sp_score              numeric,
  mo_score              numeric,
  mm_score              numeric,
  ush_total             numeric,
  -- Habitat Quality (HQ) scores
  td_score              numeric,
  ed_score              numeric,
  hq_total              numeric,
  -- Theory of Change (USpToC)
  usptoc_score          numeric,
  usptoc_max            numeric,
  -- Derived factors
  usptoc_factor         numeric,
  ush_factor            numeric,
  hq_factor             numeric,
  -- Credit output
  total_credits         numeric,
  credit_price_usd      numeric,
  total_project_cost    numeric,
  -- Change tracking
  ush_pct_change        numeric,
  hq_pct_change         numeric,
  -- Documents & metadata
  document_url          text,
  document_notes        text,
  submitted_by          uuid REFERENCES user_profiles(id) ON DELETE SET NULL,
  status                monitoring_report_status NOT NULL DEFAULT 'draft',
  created_at            timestamptz NOT NULL DEFAULT now(),
  updated_at            timestamptz NOT NULL DEFAULT now()
);

-- Credit issuances
CREATE TABLE credit_issuances (
  id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  community_id        uuid NOT NULL REFERENCES communities(id) ON DELETE CASCADE,
  crediting_period_id uuid NOT NULL REFERENCES crediting_periods(id) ON DELETE CASCADE,
  issuance_date       date NOT NULL,
  total_issued        numeric NOT NULL,
  credit_price_usd    numeric NOT NULL,
  total_value_usd     numeric NOT NULL,
  regen_project_id    text,
  regen_batch_id      text,
  notes               text,
  document_url        text,
  created_at          timestamptz NOT NULL DEFAULT now()
);

-- Credit transactions
CREATE TABLE credit_transactions (
  id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  issuance_id         uuid NOT NULL REFERENCES credit_issuances(id) ON DELETE CASCADE,
  transaction_type    transaction_type NOT NULL,
  amount              numeric NOT NULL,
  buyer_name          text,
  buyer_wallet        text,
  payment_method      payment_method,
  payment_amount_usd  numeric,
  transaction_date    date NOT NULL,
  regen_tx_hash       text,
  certificate_ref     text,
  notes               text,
  created_at          timestamptz NOT NULL DEFAULT now()
);

-- Governance records
CREATE TABLE governance_records (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  record_type     governance_record_type NOT NULL,
  title_en        text NOT NULL,
  title_es        text NOT NULL,
  status          governance_status NOT NULL DEFAULT 'open',
  priority        priority NOT NULL DEFAULT 'medium',
  description_en  text,
  description_es  text,
  owner           text,
  due_date        date,
  resolved_date   date,
  community_id    uuid REFERENCES communities(id) ON DELETE SET NULL,
  document_url    text,
  document_notes  text,
  regen_anchor    text,
  created_by      uuid REFERENCES user_profiles(id) ON DELETE SET NULL,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);

-- Onboarding pipeline
CREATE TABLE onboarding_pipeline (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  community_id    uuid NOT NULL REFERENCES communities(id) ON DELETE CASCADE,
  stage           onboarding_stage NOT NULL DEFAULT 'prospect',
  stage_started   date,
  stage_target    date,
  stage_completed date,
  notes           text,
  blockers        text,
  assigned_to     uuid REFERENCES user_profiles(id) ON DELETE SET NULL,
  updated_at      timestamptz NOT NULL DEFAULT now()
);

-- Community investments
CREATE TABLE community_investments (
  id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  community_id        uuid NOT NULL REFERENCES communities(id) ON DELETE CASCADE,
  crediting_period_id uuid NOT NULL REFERENCES crediting_periods(id) ON DELETE CASCADE,
  assembly_date       date,
  category            investment_category NOT NULL,
  description_en      text NOT NULL,
  description_es      text NOT NULL,
  amount_usd          numeric,
  units               text,
  status              investment_status NOT NULL DEFAULT 'planned',
  document_url        text,
  created_by          uuid REFERENCES user_profiles(id) ON DELETE SET NULL,
  created_at          timestamptz NOT NULL DEFAULT now()
);

-- Documents
CREATE TABLE documents (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type   text NOT NULL,
  entity_id     uuid NOT NULL,
  file_name     text NOT NULL,
  storage_path  text,
  external_url  text,
  doc_type      doc_type NOT NULL DEFAULT 'other',
  uploaded_by   uuid REFERENCES user_profiles(id) ON DELETE SET NULL,
  created_at    timestamptz NOT NULL DEFAULT now()
);

-- =============================================================================
-- UPDATED_AT TRIGGER
-- =============================================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_communities_updated_at
  BEFORE UPDATE ON communities
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_monitoring_reports_updated_at
  BEFORE UPDATE ON monitoring_reports
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_governance_records_updated_at
  BEFORE UPDATE ON governance_records
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_onboarding_pipeline_updated_at
  BEFORE UPDATE ON onboarding_pipeline
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =============================================================================
-- ROW LEVEL SECURITY
-- =============================================================================

-- Enable RLS on all tables
ALTER TABLE user_profiles        ENABLE ROW LEVEL SECURITY;
ALTER TABLE communities          ENABLE ROW LEVEL SECURITY;
ALTER TABLE crediting_periods    ENABLE ROW LEVEL SECURITY;
ALTER TABLE monitoring_reports   ENABLE ROW LEVEL SECURITY;
ALTER TABLE credit_issuances     ENABLE ROW LEVEL SECURITY;
ALTER TABLE credit_transactions  ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance_records   ENABLE ROW LEVEL SECURITY;
ALTER TABLE onboarding_pipeline  ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_investments ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents            ENABLE ROW LEVEL SECURITY;

-- ---------------------------------------------------------------------------
-- Helper: get the current user's role
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION current_user_role()
RETURNS user_role AS $$
  SELECT role FROM user_profiles WHERE id = auth.uid();
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Helper: get the current user's community_id
CREATE OR REPLACE FUNCTION current_user_community_id()
RETURNS uuid AS $$
  SELECT community_id FROM user_profiles WHERE id = auth.uid();
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- ---------------------------------------------------------------------------
-- COORDINATORS: full read/write on everything
-- ---------------------------------------------------------------------------

-- Macro-style policies for coordinators (all tables, all operations)
DO $$
DECLARE
  tbl text;
BEGIN
  FOR tbl IN
    SELECT unnest(ARRAY[
      'user_profiles', 'communities', 'crediting_periods', 'monitoring_reports',
      'credit_issuances', 'credit_transactions', 'governance_records',
      'onboarding_pipeline', 'community_investments', 'documents'
    ])
  LOOP
    EXECUTE format(
      'CREATE POLICY coordinator_select_%1$s ON %1$s FOR SELECT TO authenticated USING (current_user_role() = ''coordinator'')',
      tbl
    );
    EXECUTE format(
      'CREATE POLICY coordinator_insert_%1$s ON %1$s FOR INSERT TO authenticated WITH CHECK (current_user_role() = ''coordinator'')',
      tbl
    );
    EXECUTE format(
      'CREATE POLICY coordinator_update_%1$s ON %1$s FOR UPDATE TO authenticated USING (current_user_role() = ''coordinator'') WITH CHECK (current_user_role() = ''coordinator'')',
      tbl
    );
    EXECUTE format(
      'CREATE POLICY coordinator_delete_%1$s ON %1$s FOR DELETE TO authenticated USING (current_user_role() = ''coordinator'')',
      tbl
    );
  END LOOP;
END $$;

-- ---------------------------------------------------------------------------
-- EXECUTIVES: read-only on everything
-- ---------------------------------------------------------------------------

DO $$
DECLARE
  tbl text;
BEGIN
  FOR tbl IN
    SELECT unnest(ARRAY[
      'user_profiles', 'communities', 'crediting_periods', 'monitoring_reports',
      'credit_issuances', 'credit_transactions', 'governance_records',
      'onboarding_pipeline', 'community_investments', 'documents'
    ])
  LOOP
    EXECUTE format(
      'CREATE POLICY executive_select_%1$s ON %1$s FOR SELECT TO authenticated USING (current_user_role() = ''executive'')',
      tbl
    );
  END LOOP;
END $$;

-- ---------------------------------------------------------------------------
-- COMMUNITY MONITORS: read own community, insert monitoring_reports & documents
-- ---------------------------------------------------------------------------

-- Community monitors can read their own community row
CREATE POLICY monitor_select_communities ON communities
  FOR SELECT TO authenticated
  USING (
    current_user_role() = 'community_monitor'
    AND id = current_user_community_id()
  );

-- Community monitors can read their own profile
CREATE POLICY monitor_select_user_profiles ON user_profiles
  FOR SELECT TO authenticated
  USING (
    current_user_role() = 'community_monitor'
    AND id = auth.uid()
  );

-- Community monitors can read crediting periods for their community
CREATE POLICY monitor_select_crediting_periods ON crediting_periods
  FOR SELECT TO authenticated
  USING (
    current_user_role() = 'community_monitor'
    AND community_id = current_user_community_id()
  );

-- Community monitors can read & insert monitoring reports for their community
CREATE POLICY monitor_select_monitoring_reports ON monitoring_reports
  FOR SELECT TO authenticated
  USING (
    current_user_role() = 'community_monitor'
    AND community_id = current_user_community_id()
  );

CREATE POLICY monitor_insert_monitoring_reports ON monitoring_reports
  FOR INSERT TO authenticated
  WITH CHECK (
    current_user_role() = 'community_monitor'
    AND community_id = current_user_community_id()
  );

-- Community monitors can read credit issuances for their community
CREATE POLICY monitor_select_credit_issuances ON credit_issuances
  FOR SELECT TO authenticated
  USING (
    current_user_role() = 'community_monitor'
    AND community_id = current_user_community_id()
  );

-- Community monitors can read credit transactions via their community's issuances
CREATE POLICY monitor_select_credit_transactions ON credit_transactions
  FOR SELECT TO authenticated
  USING (
    current_user_role() = 'community_monitor'
    AND issuance_id IN (
      SELECT ci.id FROM credit_issuances ci
      WHERE ci.community_id = current_user_community_id()
    )
  );

-- Community monitors can read governance records for their community (or global)
CREATE POLICY monitor_select_governance_records ON governance_records
  FOR SELECT TO authenticated
  USING (
    current_user_role() = 'community_monitor'
    AND (community_id = current_user_community_id() OR community_id IS NULL)
  );

-- Community monitors can read their community's onboarding pipeline
CREATE POLICY monitor_select_onboarding_pipeline ON onboarding_pipeline
  FOR SELECT TO authenticated
  USING (
    current_user_role() = 'community_monitor'
    AND community_id = current_user_community_id()
  );

-- Community monitors can read their community's investments
CREATE POLICY monitor_select_community_investments ON community_investments
  FOR SELECT TO authenticated
  USING (
    current_user_role() = 'community_monitor'
    AND community_id = current_user_community_id()
  );

-- Community monitors can read & insert documents for their community
CREATE POLICY monitor_select_documents ON documents
  FOR SELECT TO authenticated
  USING (
    current_user_role() = 'community_monitor'
  );

CREATE POLICY monitor_insert_documents ON documents
  FOR INSERT TO authenticated
  WITH CHECK (
    current_user_role() = 'community_monitor'
  );
