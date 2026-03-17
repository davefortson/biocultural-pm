export type UserRole = 'coordinator' | 'community_monitor' | 'executive'

export type CommunityStatus = 'prospect' | 'onboarding' | 'active' | 'paused'

export type CreditingPeriodStatus = 'active' | 'closed' | 'verified'

export type MonitoringReportStatus = 'draft' | 'submitted' | 'verified'

export type TransactionType = 'distributed_wallet' | 'retired_custodially' | 'listed_for_sale' | 'sold'

export type PaymentMethod = 'stripe' | 'web3' | 'wire' | 'invoice'

export type GovernanceRecordType = 'decision' | 'legal_agreement' | 'retrospective' | 'action_item' | 'meeting_note' | 'methodology_update' | 'grant_update'

export type GovernanceStatus = 'open' | 'in_progress' | 'resolved' | 'deferred'

export type Priority = 'high' | 'medium' | 'low'

export type OnboardingStage =
  | 'prospect'
  | 'initial_contact'
  | 'fpic_process'
  | 'plan_de_vida_review'
  | 'territory_mapping'
  | 'baseline_assessment'
  | 'methodology_adaptation'
  | 'legal_agreement'
  | 'registry_registration'
  | 'first_monitoring'
  | 'credit_ready'

export type InvestmentCategory =
  | 'infrastructure'
  | 'education'
  | 'food_security'
  | 'ecotourism'
  | 'monitoring_equipment'
  | 'reforestation'
  | 'administration_governance'
  | 'health'
  | 'cultural_programs'

export type InvestmentStatus = 'planned' | 'approved' | 'in_progress' | 'completed'

export type DocType = 'monitoring_report' | 'legal_agreement' | 'methodology' | 'meeting_minutes' | 'grant_doc' | 'other'

export interface UserProfile {
  id: string
  email: string
  full_name: string
  role: UserRole
  community_id: string | null
  language_preference: 'en' | 'es'
  is_admin: boolean
  created_at: string
}

export interface Community {
  id: string
  name_en: string
  name_es: string
  nation: string
  country: string
  status: CommunityStatus
  territory_ha: number | null
  project_start: string | null
  coordinator_id: string | null
  notes: string | null
  created_at: string
  updated_at: string
}

export interface CreditingPeriod {
  id: string
  community_id: string
  period_label: string
  start_date: string
  end_date: string
  status: CreditingPeriodStatus
  created_at: string
}

export interface MonitoringReport {
  id: string
  community_id: string
  crediting_period_id: string
  report_date: string
  version: string | null
  prepared_by: string[]
  habitat_area_ha: number | null
  consolidated_area_ha: number | null
  property_area_ha: number | null
  pa_score: number | null
  sp_score: number | null
  mo_score: number | null
  mm_score: number | null
  ush_total: number | null
  td_score: number | null
  ed_score: number | null
  hq_total: number | null
  usptoc_score: number | null
  usptoc_max: number | null
  usptoc_factor: number | null
  ush_factor: number | null
  hq_factor: number | null
  total_credits: number | null
  credit_price_usd: number | null
  total_project_cost: number | null
  ush_pct_change: number | null
  hq_pct_change: number | null
  document_url: string | null
  document_notes: string | null
  submitted_by: string | null
  status: MonitoringReportStatus
  created_at: string
  updated_at: string
}

export interface CreditIssuance {
  id: string
  community_id: string
  crediting_period_id: string
  issuance_date: string
  total_issued: number
  credit_price_usd: number
  total_value_usd: number
  regen_project_id: string | null
  regen_batch_id: string | null
  notes: string | null
  document_url: string | null
  created_at: string
}

export interface CreditTransaction {
  id: string
  issuance_id: string
  transaction_type: TransactionType
  amount: number
  buyer_name: string | null
  buyer_wallet: string | null
  payment_method: PaymentMethod | null
  payment_amount_usd: number | null
  transaction_date: string
  regen_tx_hash: string | null
  certificate_ref: string | null
  notes: string | null
  created_at: string
}

export interface GovernanceRecord {
  id: string
  record_type: GovernanceRecordType
  title_en: string
  title_es: string
  status: GovernanceStatus
  priority: Priority
  description_en: string | null
  description_es: string | null
  owner: string | null
  due_date: string | null
  resolved_date: string | null
  community_id: string | null
  document_url: string | null
  document_notes: string | null
  regen_anchor: string | null
  created_by: string | null
  created_at: string
  updated_at: string
}

export interface OnboardingPipeline {
  id: string
  community_id: string
  stage: OnboardingStage
  stage_started: string | null
  stage_target: string | null
  stage_completed: string | null
  notes: string | null
  blockers: string | null
  assigned_to: string | null
  updated_at: string
}

export interface CommunityInvestment {
  id: string
  community_id: string
  crediting_period_id: string
  assembly_date: string | null
  category: InvestmentCategory
  description_en: string
  description_es: string
  amount_usd: number | null
  units: string | null
  status: InvestmentStatus
  document_url: string | null
  created_by: string | null
  created_at: string
}

export interface Document {
  id: string
  entity_type: string
  entity_id: string
  file_name: string
  storage_path: string | null
  external_url: string | null
  doc_type: DocType
  uploaded_by: string | null
  created_at: string
}
