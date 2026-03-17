import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

// ── Types ──────────────────────────────────────────────────────────────────────

type RecordType =
  | 'methodology_update'
  | 'legal_agreement'
  | 'retrospective'
  | 'action_item'
  | 'grant_update'
  | 'decision'

type Status = 'open' | 'in_progress' | 'resolved' | 'deferred'
type Priority = 'high' | 'medium' | 'low'

interface GovernanceRecordDetail {
  id: string
  titleEn: string
  titleEs: string
  type: RecordType
  status: Status
  priority: Priority
  descriptionEn: string
  descriptionEs: string
  owner: string
  dueDate: string
  resolvedDate: string | null
  linkedDocuments: { label: string; url: string }[]
}

// ── Hardcoded example (record 1) ───────────────────────────────────────────────

const EXAMPLE_RECORD: GovernanceRecordDetail = {
  id: '1',
  titleEn: 'Update ERA methodology for Sharamentsa 2026',
  titleEs: 'Actualizar la metodologia ERA para Sharamentsa 2026',
  type: 'methodology_update',
  status: 'open',
  priority: 'high',
  descriptionEn:
    'The ERA methodology needs to be updated to incorporate the Sharamentsa community area for the 2026 credit vintage. This includes revising boundary definitions, baseline calculations, and monitoring protocols to reflect the expanded project scope.',
  descriptionEs:
    'La metodologia ERA debe actualizarse para incorporar el area de la comunidad Sharamentsa para la cosecha de creditos 2026. Esto incluye la revision de las definiciones de limites, los calculos de linea base y los protocolos de monitoreo para reflejar el alcance ampliado del proyecto.',
  owner: 'RND + ERA Brazil',
  dueDate: '2026-04-15',
  resolvedDate: null,
  linkedDocuments: [
    { label: 'ERA Methodology v3.2 (Draft)', url: '#' },
    { label: 'Sharamentsa Boundary Map', url: '#' },
  ],
}

// ── Helpers ────────────────────────────────────────────────────────────────────

const TYPE_LABELS: Record<RecordType, string> = {
  methodology_update: 'Methodology',
  legal_agreement: 'Legal',
  retrospective: 'Retrospective',
  action_item: 'Action Item',
  grant_update: 'Grant',
  decision: 'Decision',
}

const STATUS_LABELS: Record<Status, string> = {
  open: 'Open',
  in_progress: 'In Progress',
  resolved: 'Resolved',
  deferred: 'Deferred',
}

const PRIORITY_COLORS: Record<Priority, string> = {
  high: 'bg-red-500/20 text-red-400 border-red-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  low: 'bg-green-500/20 text-green-400 border-green-500/30',
}

const TYPE_COLORS: Record<RecordType, string> = {
  methodology_update: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  legal_agreement: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  retrospective: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
  action_item: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  grant_update: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  decision: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
}

const STATUS_COLORS: Record<Status, string> = {
  open: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  in_progress: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  resolved: 'bg-green-500/20 text-green-400 border-green-500/30',
  deferred: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
}

// ── Page ───────────────────────────────────────────────────────────────────────

export default async function GovernanceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  // In production this would fetch by id. For now, use example data.
  const record = EXAMPLE_RECORD
  void id // consumed for future use

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Back */}
      <Button variant="ghost" size="sm" asChild>
        <Link href="/governance" className="gap-2">
          <span aria-hidden>&larr;</span> Back to Governance Log
        </Link>
      </Button>

      {/* Title + Badges */}
      <div className="space-y-3">
        <h1 className="text-2xl font-bold tracking-tight">{record.titleEn}</h1>
        <p className="text-lg text-muted-foreground">{record.titleEs}</p>
        <div className="flex flex-wrap gap-2">
          <Badge className={TYPE_COLORS[record.type]}>
            {TYPE_LABELS[record.type]}
          </Badge>
          <Badge className={STATUS_COLORS[record.status]}>
            {STATUS_LABELS[record.status]}
          </Badge>
          <Badge className={PRIORITY_COLORS[record.priority]}>
            {record.priority.charAt(0).toUpperCase() + record.priority.slice(1)} Priority
          </Badge>
        </div>
      </div>

      <Separator />

      {/* Meta */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Owner
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm font-semibold">{record.owner}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Due Date
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm font-semibold">{record.dueDate}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Resolved Date
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm font-semibold">
              {record.resolvedDate ?? 'Not yet resolved'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Description EN / ES side by side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Description (EN)</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {record.descriptionEn}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Descripcion (ES)</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {record.descriptionEs}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Linked Documents */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Linked Documents</CardTitle>
        </CardHeader>
        <CardContent>
          {record.linkedDocuments.length === 0 ? (
            <p className="text-sm text-muted-foreground">No linked documents.</p>
          ) : (
            <ul className="space-y-2">
              {record.linkedDocuments.map((doc, i) => (
                <li key={i}>
                  <a
                    href={doc.url}
                    className="text-sm text-[#4FB573] hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {doc.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
