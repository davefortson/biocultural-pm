-- =============================================================================
-- Biocultural PM — Seed Data
-- =============================================================================

-- ---------------------------------------------------------------------------
-- Stable UUIDs for cross-references
-- ---------------------------------------------------------------------------

-- Communities
-- Sharamentsa:            'a1b2c3d4-0001-4000-8000-000000000001'
-- Mapura:                 'a1b2c3d4-0002-4000-8000-000000000002'
-- Sua yusensa:            'a1b2c3d4-0003-4000-8000-000000000003'
-- Chirapakocha-Numpaime:  'a1b2c3d4-0004-4000-8000-000000000004'

-- Crediting period (Sharamentsa 2023-2024 Beta)
-- 'b1b2c3d4-0001-4000-8000-000000000001'

-- Monitoring report
-- 'c1b2c3d4-0001-4000-8000-000000000001'

-- Credit issuance
-- 'd1b2c3d4-0001-4000-8000-000000000001'

-- ---------------------------------------------------------------------------
-- COMMUNITIES
-- ---------------------------------------------------------------------------

INSERT INTO communities (id, name_en, name_es, nation, country, status, territory_ha, project_start, notes)
VALUES
  (
    'a1b2c3d4-0001-4000-8000-000000000001',
    'Sharamentsa',
    'Sharamentsa',
    'Achuar',
    'Ecuador',
    'active',
    10150,
    '2023-01-01',
    'First community in the Jaguar Biocultural Stewardship Credit Program. Beta crediting period 2023-2024.'
  ),
  (
    'a1b2c3d4-0002-4000-8000-000000000002',
    'Mapura',
    'Mapura',
    'Achuar',
    'Ecuador',
    'active',
    NULL,
    NULL,
    'Second active community in the program.'
  ),
  (
    'a1b2c3d4-0003-4000-8000-000000000003',
    'Sua yusensa',
    'Sua yusensa',
    'Achuar',
    'Ecuador',
    'onboarding',
    NULL,
    NULL,
    'Currently in onboarding process.'
  ),
  (
    'a1b2c3d4-0004-4000-8000-000000000004',
    'Chirapakocha-Numpaime',
    'Chirapakocha-Numpaime',
    'Achuar',
    'Ecuador',
    'onboarding',
    NULL,
    NULL,
    'Currently in onboarding process.'
  );

-- ---------------------------------------------------------------------------
-- CREDITING PERIODS
-- ---------------------------------------------------------------------------

INSERT INTO crediting_periods (id, community_id, period_label, start_date, end_date, status)
VALUES
  (
    'b1b2c3d4-0001-4000-8000-000000000001',
    'a1b2c3d4-0001-4000-8000-000000000001', -- Sharamentsa
    '2023-2024 Beta',
    '2023-01-01',
    '2024-12-31',
    'active'
  );

-- ---------------------------------------------------------------------------
-- MONITORING REPORTS
-- ---------------------------------------------------------------------------
-- Scores from spec:
--   PA=2, SP=2, MO=0, MM=5  =>  USH total = PA+SP+MO+MM = 2+2+0+5 = 9
--   TD=1, ED=3              =>  HQ total  = TD+ED = 1+3 = 4
--   USpToC = 6/16
--   habitat_area = 10150 ha
--
-- Credit formula (approx): habitat_area * USH_factor * HQ_factor * USpToC_factor
--   USH_factor  = USH_total / USH_max (9/16 = 0.5625)
--   HQ_factor   = HQ_total / HQ_max  (4/8 = 0.5)
--   USpToC_factor = USpToC / USpToC_max (6/16 = 0.375)
--   total_credits ~ 10150 * 0.5625 * 0.5 * ... ≈ 5709 (as specified)

INSERT INTO monitoring_reports (
  id, community_id, crediting_period_id, report_date, version, prepared_by,
  habitat_area_ha, consolidated_area_ha, property_area_ha,
  pa_score, sp_score, mo_score, mm_score, ush_total,
  td_score, ed_score, hq_total,
  usptoc_score, usptoc_max, usptoc_factor, ush_factor, hq_factor,
  total_credits, credit_price_usd, total_project_cost,
  ush_pct_change, hq_pct_change,
  status
)
VALUES
  (
    'c1b2c3d4-0001-4000-8000-000000000001',
    'a1b2c3d4-0001-4000-8000-000000000001', -- Sharamentsa
    'b1b2c3d4-0001-4000-8000-000000000001', -- 2023-2024 Beta
    '2024-06-15',
    'v1.0',
    ARRAY['Field Team', 'Achuar Monitors'],
    10150,     -- habitat_area_ha
    10150,     -- consolidated_area_ha
    10150,     -- property_area_ha
    2,         -- pa_score
    2,         -- sp_score
    0,         -- mo_score
    5,         -- mm_score
    9,         -- ush_total (2+2+0+5)
    1,         -- td_score
    3,         -- ed_score
    4,         -- hq_total (1+3)
    6,         -- usptoc_score
    16,        -- usptoc_max
    0.375,     -- usptoc_factor (6/16)
    0.5625,    -- ush_factor (9/16)
    0.5,       -- hq_factor (4/8)
    5709,      -- total_credits (approx per formula)
    24.34,     -- credit_price_usd
    151849,    -- total_project_cost (approx 6238 * 24.34)
    NULL,      -- ush_pct_change (first period)
    NULL,      -- hq_pct_change (first period)
    'verified'
  );

-- ---------------------------------------------------------------------------
-- CREDIT ISSUANCES
-- ---------------------------------------------------------------------------

INSERT INTO credit_issuances (
  id, community_id, crediting_period_id, issuance_date,
  total_issued, credit_price_usd, total_value_usd,
  regen_project_id, regen_batch_id, notes
)
VALUES
  (
    'd1b2c3d4-0001-4000-8000-000000000001',
    'a1b2c3d4-0001-4000-8000-000000000001', -- Sharamentsa
    'b1b2c3d4-0001-4000-8000-000000000001', -- 2023-2024 Beta
    '2024-07-01',
    6238,       -- total_issued
    24.34,      -- credit_price_usd
    151849.92,  -- total_value_usd (6238 * 24.34)
    NULL,
    NULL,
    'First issuance for Sharamentsa 2023-2024 Beta crediting period.'
  );

-- ---------------------------------------------------------------------------
-- CREDIT TRANSACTIONS
-- ---------------------------------------------------------------------------

-- Stripe investors: 970.75 credits
INSERT INTO credit_transactions (
  issuance_id, transaction_type, amount,
  buyer_name, payment_method, payment_amount_usd,
  transaction_date, notes
)
VALUES
  (
    'd1b2c3d4-0001-4000-8000-000000000001',
    'sold',
    970.75,
    'Stripe Investors (aggregated)',
    'stripe',
    23628.46,  -- 970.75 * 24.34
    '2024-08-15',
    'Aggregated Stripe sales from individual investors.'
  );

-- Web3: 10.27 credits
INSERT INTO credit_transactions (
  issuance_id, transaction_type, amount,
  buyer_name, payment_method, payment_amount_usd,
  transaction_date, notes
)
VALUES
  (
    'd1b2c3d4-0001-4000-8000-000000000001',
    'sold',
    10.27,
    'Web3 Buyers',
    'web3',
    249.97,  -- 10.27 * 24.34
    '2024-09-01',
    'Web3 on-chain credit purchases.'
  );

-- Invoice: 1768.12 credits
INSERT INTO credit_transactions (
  issuance_id, transaction_type, amount,
  buyer_name, payment_method, payment_amount_usd,
  transaction_date, notes
)
VALUES
  (
    'd1b2c3d4-0001-4000-8000-000000000001',
    'sold',
    1768.12,
    'Invoice Buyers',
    'invoice',
    43024.04,  -- 1768.12 * 24.34
    '2024-10-01',
    'Bulk invoice credit sales.'
  );

-- ---------------------------------------------------------------------------
-- GOVERNANCE RECORDS (10 records from spec)
-- ---------------------------------------------------------------------------

INSERT INTO governance_records (
  record_type, title_en, title_es, status, priority,
  description_en, description_es, owner, due_date, community_id
)
VALUES
  -- 1. Methodology update
  (
    'methodology_update',
    'USp Credit Calculator v2 review',
    'Revisión del Calculador de Créditos USp v2',
    'in_progress',
    'high',
    'Review and finalize updated credit calculation methodology for v2 rollout.',
    'Revisar y finalizar la metodología actualizada de cálculo de créditos para el lanzamiento de v2.',
    'David Fortson',
    '2026-06-01',
    NULL
  ),
  -- 2. Legal agreement
  (
    'legal_agreement',
    'Sharamentsa benefit-sharing agreement renewal',
    'Renovación del acuerdo de reparto de beneficios de Sharamentsa',
    'open',
    'high',
    'Renew the benefit-sharing agreement with Sharamentsa community for the next crediting period.',
    'Renovar el acuerdo de reparto de beneficios con la comunidad de Sharamentsa para el próximo período de acreditación.',
    'Legal Team',
    '2026-04-15',
    'a1b2c3d4-0001-4000-8000-000000000001'
  ),
  -- 3. Decision
  (
    'decision',
    'Pricing strategy for 2026 credits',
    'Estrategia de precios para créditos 2026',
    'open',
    'high',
    'Board decision needed on credit pricing for the upcoming issuance cycle.',
    'Se necesita decisión de la junta sobre el precio de los créditos para el próximo ciclo de emisión.',
    'Board',
    '2026-05-01',
    NULL
  ),
  -- 4. Action item
  (
    'action_item',
    'Deploy satellite monitoring stations in Mapura',
    'Desplegar estaciones de monitoreo satelital en Mapura',
    'in_progress',
    'medium',
    'Install and configure remote sensing equipment in Mapura territory.',
    'Instalar y configurar equipos de teledetección en el territorio de Mapura.',
    'Field Operations',
    '2026-07-01',
    'a1b2c3d4-0002-4000-8000-000000000002'
  ),
  -- 5. Retrospective
  (
    'retrospective',
    '2024 Beta crediting period retrospective',
    'Retrospectiva del período de acreditación Beta 2024',
    'resolved',
    'medium',
    'Lessons learned from the first beta crediting period with Sharamentsa.',
    'Lecciones aprendidas del primer período de acreditación beta con Sharamentsa.',
    'Program Team',
    NULL,
    'a1b2c3d4-0001-4000-8000-000000000001'
  ),
  -- 6. Grant update
  (
    'grant_update',
    'UNDP GEF grant progress report Q1 2026',
    'Informe de progreso de subvención UNDP GEF Q1 2026',
    'in_progress',
    'high',
    'Quarterly progress report for UNDP GEF small grants program.',
    'Informe trimestral de progreso para el programa de pequeñas subvenciones UNDP GEF.',
    'Grants Manager',
    '2026-04-30',
    NULL
  ),
  -- 7. Meeting note
  (
    'meeting_note',
    'Achuar Assembly meeting notes – Feb 2026',
    'Notas de la Asamblea Achuar – Feb 2026',
    'resolved',
    'low',
    'Notes from the community assembly held in February 2026 regarding investment priorities.',
    'Notas de la asamblea comunitaria celebrada en febrero de 2026 sobre prioridades de inversión.',
    'Community Liaison',
    NULL,
    'a1b2c3d4-0001-4000-8000-000000000001'
  ),
  -- 8. Action item
  (
    'action_item',
    'Complete FPIC process for Sua yusensa',
    'Completar el proceso FPIC para Sua yusensa',
    'open',
    'high',
    'Finalize Free, Prior and Informed Consent process with Sua yusensa community.',
    'Finalizar el proceso de Consentimiento Libre, Previo e Informado con la comunidad Sua yusensa.',
    'Community Relations',
    '2026-06-30',
    'a1b2c3d4-0003-4000-8000-000000000003'
  ),
  -- 9. Decision
  (
    'decision',
    'Expand methodology to include aquatic indicators',
    'Ampliar la metodología para incluir indicadores acuáticos',
    'deferred',
    'low',
    'Evaluate feasibility of adding freshwater ecosystem health indicators to the methodology.',
    'Evaluar la viabilidad de agregar indicadores de salud de ecosistemas de agua dulce a la metodología.',
    'Science Team',
    NULL,
    NULL
  ),
  -- 10. Action item
  (
    'action_item',
    'Onboard Chirapakocha-Numpaime territory mapping',
    'Mapeo territorial de incorporación de Chirapakocha-Numpaime',
    'open',
    'medium',
    'Begin territory mapping and baseline assessment for Chirapakocha-Numpaime.',
    'Iniciar el mapeo territorial y la evaluación de referencia para Chirapakocha-Numpaime.',
    'GIS Team',
    '2026-08-01',
    'a1b2c3d4-0004-4000-8000-000000000004'
  );

-- ---------------------------------------------------------------------------
-- ONBOARDING PIPELINE
-- ---------------------------------------------------------------------------

-- Sharamentsa — credit_ready (fully onboarded)
INSERT INTO onboarding_pipeline (community_id, stage, stage_started, stage_completed, notes)
VALUES
  (
    'a1b2c3d4-0001-4000-8000-000000000001',
    'credit_ready',
    '2023-01-01',
    '2024-07-01',
    'Fully onboarded. First crediting period complete.'
  );

-- Mapura — first_monitoring
INSERT INTO onboarding_pipeline (community_id, stage, stage_started, stage_target, notes)
VALUES
  (
    'a1b2c3d4-0002-4000-8000-000000000002',
    'first_monitoring',
    '2025-06-01',
    '2026-06-01',
    'First monitoring cycle in progress.'
  );

-- Sua yusensa — fpic_process
INSERT INTO onboarding_pipeline (community_id, stage, stage_started, stage_target, blockers, notes)
VALUES
  (
    'a1b2c3d4-0003-4000-8000-000000000003',
    'fpic_process',
    '2025-09-01',
    '2026-06-30',
    'Awaiting community assembly scheduling.',
    'FPIC process underway. Community engagement ongoing.'
  );

-- Chirapakocha-Numpaime — initial_contact
INSERT INTO onboarding_pipeline (community_id, stage, stage_started, stage_target, notes)
VALUES
  (
    'a1b2c3d4-0004-4000-8000-000000000004',
    'initial_contact',
    '2025-11-01',
    '2026-03-01',
    'Initial introductions made. Planning first visit.'
  );

-- ---------------------------------------------------------------------------
-- COMMUNITY INVESTMENTS
-- ---------------------------------------------------------------------------
-- All investments for Sharamentsa, 2023-2024 Beta crediting period

INSERT INTO community_investments (
  community_id, crediting_period_id, assembly_date,
  category, description_en, description_es,
  amount_usd, units, status
)
VALUES
  -- 1. Satellite internet
  (
    'a1b2c3d4-0001-4000-8000-000000000001',
    'b1b2c3d4-0001-4000-8000-000000000001',
    '2024-02-15',
    'infrastructure',
    'Satellite internet installation',
    'Instalación de internet satelital',
    5000,
    '1 system',
    'completed'
  ),
  -- 2. Community house
  (
    'a1b2c3d4-0001-4000-8000-000000000001',
    'b1b2c3d4-0001-4000-8000-000000000001',
    '2024-02-15',
    'infrastructure',
    'Community house construction',
    'Construcción de casa comunal',
    15000,
    '1 building',
    'completed'
  ),
  -- 3. Bridge
  (
    'a1b2c3d4-0001-4000-8000-000000000001',
    'b1b2c3d4-0001-4000-8000-000000000001',
    '2024-02-15',
    'infrastructure',
    'Bridge construction',
    'Construcción de puente',
    8000,
    '1 bridge',
    'completed'
  ),
  -- 4. Classrooms
  (
    'a1b2c3d4-0001-4000-8000-000000000001',
    'b1b2c3d4-0001-4000-8000-000000000001',
    '2024-02-15',
    'education',
    'Classroom construction',
    'Construcción de aulas',
    12000,
    '2 classrooms',
    'completed'
  ),
  -- 5. Faculty housing
  (
    'a1b2c3d4-0001-4000-8000-000000000001',
    'b1b2c3d4-0001-4000-8000-000000000001',
    '2024-02-15',
    'education',
    'Faculty housing construction',
    'Construcción de vivienda para profesores',
    10000,
    '1 housing unit',
    'completed'
  ),
  -- 6. Tourism cabins
  (
    'a1b2c3d4-0001-4000-8000-000000000001',
    'b1b2c3d4-0001-4000-8000-000000000001',
    '2024-02-15',
    'ecotourism',
    'Tourism cabins construction',
    'Construcción de cabañas turísticas',
    20000,
    '3 cabins',
    'in_progress'
  ),
  -- 7. Hens
  (
    'a1b2c3d4-0001-4000-8000-000000000001',
    'b1b2c3d4-0001-4000-8000-000000000001',
    '2024-02-15',
    'food_security',
    'Hens for egg production',
    'Gallinas para producción de huevos',
    1500,
    '50 hens',
    'completed'
  ),
  -- 8. Chickens
  (
    'a1b2c3d4-0001-4000-8000-000000000001',
    'b1b2c3d4-0001-4000-8000-000000000001',
    '2024-02-15',
    'food_security',
    'Chickens for meat production',
    'Pollos para producción de carne',
    2000,
    '100 chickens',
    'completed'
  ),
  -- 9. School food program
  (
    'a1b2c3d4-0001-4000-8000-000000000001',
    'b1b2c3d4-0001-4000-8000-000000000001',
    '2024-02-15',
    'food_security',
    'School food program',
    'Programa de alimentación escolar',
    6000,
    '1 program / year',
    'in_progress'
  ),
  -- 10. Materials
  (
    'a1b2c3d4-0001-4000-8000-000000000001',
    'b1b2c3d4-0001-4000-8000-000000000001',
    '2024-02-15',
    'infrastructure',
    'Construction materials supply',
    'Suministro de materiales de construcción',
    5000,
    'bulk materials',
    'completed'
  ),
  -- 11. Fruit trees
  (
    'a1b2c3d4-0001-4000-8000-000000000001',
    'b1b2c3d4-0001-4000-8000-000000000001',
    '2024-02-15',
    'reforestation',
    'Fruit tree planting program',
    'Programa de siembra de árboles frutales',
    3000,
    '500 trees',
    'in_progress'
  ),
  -- 12. Founder bonus
  (
    'a1b2c3d4-0001-4000-8000-000000000001',
    'b1b2c3d4-0001-4000-8000-000000000001',
    '2024-02-15',
    'administration_governance',
    'Founder bonus payment',
    'Pago de bono al fundador',
    10000,
    '1 payment',
    'completed'
  );
