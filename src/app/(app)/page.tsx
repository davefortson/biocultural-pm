import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import {
  Coins,
  Users,
  ScrollText,
  Activity,
  GitBranch,
  Heart,
} from 'lucide-react'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

// TODO: Replace with Supabase queries once connected
// import { createClient } from '@/lib/supabase/server'
//
// async function getDashboardData() {
//   const supabase = await createClient()
//
//   const [credits, communities, governance, monitoring, pipeline, benefits] =
//     await Promise.all([
//       supabase.rpc('get_credits_summary'),
//       supabase.from('communities').select('id, name, status'),
//       supabase.from('governance_items').select('*').eq('status', 'open').order('priority'),
//       supabase.from('monitoring_reports').select('*').order('created_at', { ascending: false }).limit(1),
//       supabase.from('communities').select('id, name, pipeline_stage'),
//       supabase.rpc('get_benefits_summary'),
//     ])
//
//   return { credits, communities, governance, monitoring, pipeline, benefits }
// }

// ── Seed data matching the spec ─────────────────────────────────────────────

const creditsSummary = {
  totalIssued: 6_238,
  totalRetired: 2_749,
  availableForSale: 3_489,
  totalRevenue: 151_849,
}

const communitiesData = {
  active: 2,
  onboarding: 2,
  currentHa: 50_000,
  targetHa: 1_500_000,
}

const governanceItems = {
  openCount: 10,
  highPriority: 7,
  topItems: [
    {
      id: '1',
      title: 'Finalize Regen Registry listing agreement',
      type: 'legal_agreement',
    },
    {
      id: '2',
      title: 'Resolve credit pricing for Q2 2024 sales',
      type: 'decision',
    },
    {
      id: '3',
      title: 'Complete Achuar FPIC documentation review',
      type: 'action_item',
    },
  ],
}

const lastMonitoring = {
  community: 'Sharamentsa',
  period: '2023–2024 Beta',
  ush: { score: 9, factor: 0.5 },
  hq: { score: 4, factor: 0.5 },
  usptoc: { score: '6/16', factor: 0.69 },
  totalCredits: 5_709,
}

const pipelineData = {
  creditReady: 1,
  firstMonitoring: 1,
  earlierStages: 2,
}

const benefitsData = {
  totalAmount: 8_700,
  projectCount: 12,
  categoryCount: 9,
}

// ── Helpers ─────────────────────────────────────────────────────────────────

function formatNumber(n: number) {
  return n.toLocaleString('en-US')
}

function formatCurrency(n: number) {
  return `$${n.toLocaleString('en-US')}`
}

// ── Page ────────────────────────────────────────────────────────────────────

export default async function DashboardPage() {
  const t = await getTranslations('dashboard')
  const tGov = await getTranslations('governance')

  const scalingPercent =
    ((communitiesData.currentHa / communitiesData.targetHa) * 100).toFixed(1)

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('title')}</h1>
        <p className="text-muted-foreground mt-1">
          Jaguar Biocultural Stewardship Credit Program
        </p>
      </div>

      {/* Dashboard grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* ── 1. Credits Summary ──────────────────────────────────────── */}
        <Card className="sm:col-span-2 lg:col-span-2">
          <CardHeader className="flex flex-row items-center gap-2 pb-4">
            <Coins className="h-5 w-5 text-[#4FB573]" />
            <div>
              <CardTitle className="text-lg">{t('creditsSummary')}</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <StatBlock
                label={t('totalIssued')}
                value={formatNumber(creditsSummary.totalIssued)}
              />
              <StatBlock
                label={t('totalRetired')}
                value={formatNumber(creditsSummary.totalRetired)}
              />
              <StatBlock
                label={t('availableForSale')}
                value={formatNumber(creditsSummary.availableForSale)}
              />
              <StatBlock
                label={t('totalRevenue')}
                value={formatCurrency(creditsSummary.totalRevenue)}
                accent
              />
            </div>
          </CardContent>
        </Card>

        {/* ── 2. Active Communities ───────────────────────────────────── */}
        <Card>
          <CardHeader className="flex flex-row items-center gap-2 pb-4">
            <Users className="h-5 w-5 text-[#4FB573]" />
            <div>
              <CardTitle className="text-lg">
                {t('activeCommunities')}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">
                {communitiesData.active} active
              </span>{' '}
              &middot;{' '}
              <span className="font-medium text-foreground">
                {communitiesData.onboarding} onboarding
              </span>
            </p>

            {/* Scaling progress bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{t('scalingProgress')}</span>
                <span>{scalingPercent}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-[#4FB573] transition-all"
                  style={{ width: `${scalingPercent}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Current: ~{formatNumber(communitiesData.currentHa)} ha</span>
                <span>Target 2030: 1.5M ha</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* ── 3. Open Governance Items ────────────────────────────────── */}
        <Card>
          <CardHeader className="flex flex-row items-center gap-2 pb-4">
            <ScrollText className="h-5 w-5 text-[#4FB573]" />
            <div>
              <CardTitle className="text-lg">
                {t('openGovernanceItems')}
              </CardTitle>
              <CardDescription>
                {governanceItems.openCount} open &middot;{' '}
                {governanceItems.highPriority} high priority
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {governanceItems.topItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href="/governance"
                    className="group flex items-start gap-2 text-sm hover:text-[#4FB573] transition-colors"
                  >
                    <span className="mt-0.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                    <span className="flex-1 leading-snug">{item.title}</span>
                    <Badge variant="outline" className="shrink-0 text-[10px]">
                      {tGov(item.type as 'decision' | 'legal_agreement' | 'action_item')}
                    </Badge>
                  </Link>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* ── 4. Last Monitoring Period ───────────────────────────────── */}
        <Card>
          <CardHeader className="flex flex-row items-center gap-2 pb-4">
            <Activity className="h-5 w-5 text-[#4FB573]" />
            <div>
              <CardTitle className="text-lg">
                {t('lastMonitoringPeriod')}
              </CardTitle>
              <CardDescription>
                {lastMonitoring.community} {lastMonitoring.period}
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <ScoreRow
                label="USH"
                value={String(lastMonitoring.ush.score)}
                factor={lastMonitoring.ush.factor}
              />
              <ScoreRow
                label="HQ"
                value={String(lastMonitoring.hq.score)}
                factor={lastMonitoring.hq.factor}
              />
              <ScoreRow
                label="USpToC"
                value={lastMonitoring.usptoc.score}
                factor={lastMonitoring.usptoc.factor}
              />
              <div className="border-t pt-3 mt-3 flex items-center justify-between">
                <span className="text-sm font-medium">Total Credits</span>
                <span className="text-lg font-bold text-[#4FB573]">
                  {formatNumber(lastMonitoring.totalCredits)}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* ── 5. Pipeline Summary ─────────────────────────────────────── */}
        <Card>
          <CardHeader className="flex flex-row items-center gap-2 pb-4">
            <GitBranch className="h-5 w-5 text-[#4FB573]" />
            <div>
              <CardTitle className="text-lg">
                {t('pipelineSummary')}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Mini horizontal stacked bar */}
            <div className="flex h-4 w-full overflow-hidden rounded-full">
              <div
                className="bg-[#4FB573]"
                style={{
                  width: `${(pipelineData.creditReady / 4) * 100}%`,
                }}
                title="Credit Ready"
              />
              <div
                className="bg-[#7FCDA0]"
                style={{
                  width: `${(pipelineData.firstMonitoring / 4) * 100}%`,
                }}
                title="First Monitoring"
              />
              <div
                className="bg-[#C5E8D3]"
                style={{
                  width: `${(pipelineData.earlierStages / 4) * 100}%`,
                }}
                title="Earlier Stages"
              />
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#4FB573]" />
                {pipelineData.creditReady} Credit Ready
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#7FCDA0]" />
                {pipelineData.firstMonitoring} First Monitoring
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#C5E8D3]" />
                {pipelineData.earlierStages} Earlier stages
              </span>
            </div>
          </CardContent>
        </Card>

        {/* ── 6. Community Benefits ───────────────────────────────────── */}
        <Card>
          <CardHeader className="flex flex-row items-center gap-2 pb-4">
            <Heart className="h-5 w-5 text-[#4FB573]" />
            <div>
              <CardTitle className="text-lg">
                {t('communityBenefits')}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-2xl font-bold">
                {formatCurrency(benefitsData.totalAmount)}
              </p>
              <p className="text-xs text-muted-foreground">
                cash + in-kind investments
              </p>
            </div>
            <p className="text-sm text-muted-foreground">
              {benefitsData.projectCount} investment projects across{' '}
              {benefitsData.categoryCount} categories
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// ── Sub-components ──────────────────────────────────────────────────────────

function StatBlock({
  label,
  value,
  accent,
}: {
  label: string
  value: string
  accent?: boolean
}) {
  return (
    <div className="space-y-1">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p
        className={`text-2xl font-bold ${
          accent ? 'text-[#4FB573]' : ''
        }`}
      >
        {value}
      </p>
    </div>
  )
}

function ScoreRow({
  label,
  value,
  factor,
}: {
  label: string
  value: string
  factor: number
}) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <div className="flex items-center gap-3">
        <span className="font-medium">{value}</span>
        <Badge variant="outline" className="text-[10px]">
          Factor: {factor.toFixed(2)}
        </Badge>
      </div>
    </div>
  )
}
