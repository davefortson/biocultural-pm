'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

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

interface GovernanceRecord {
  id: string
  title: string
  type: RecordType
  status: Status
  priority: Priority
  owner: string
  dueDate: string
}

// ── Seed Data ──────────────────────────────────────────────────────────────────

const SEED_DATA: GovernanceRecord[] = [
  {
    id: '1',
    title: 'Update ERA methodology for Sharamentsa 2026',
    type: 'methodology_update',
    status: 'open',
    priority: 'high',
    owner: 'RND + ERA Brazil',
    dueDate: '2026-04-15',
  },
  {
    id: '2',
    title: 'Revise legal agreement to include Sharamentsa',
    type: 'legal_agreement',
    status: 'open',
    priority: 'high',
    owner: 'RND + FP',
    dueDate: '2026-04-30',
  },
  {
    id: '3',
    title: 'Hold retrospective: small group',
    type: 'retrospective',
    status: 'open',
    priority: 'high',
    owner: 'Sam Bennetts',
    dueDate: '2026-03-31',
  },
  {
    id: '4',
    title: 'Hold retrospective: full coalition',
    type: 'retrospective',
    status: 'open',
    priority: 'medium',
    owner: 'Sam Bennetts',
    dueDate: '2026-04-15',
  },
  {
    id: '5',
    title: 'Coordinate credit sales campaign for 3,489 remaining',
    type: 'action_item',
    status: 'open',
    priority: 'high',
    owner: 'David Fortson (RND)',
    dueDate: '2026-04-30',
  },
  {
    id: '6',
    title: 'Finalize Naturatech grant scope',
    type: 'grant_update',
    status: 'open',
    priority: 'medium',
    owner: 'RND',
    dueDate: '2026-05-15',
  },
  {
    id: '7',
    title: 'Determine 2026 project developer',
    type: 'decision',
    status: 'open',
    priority: 'high',
    owner: 'Coalition',
    dueDate: '2026-04-01',
  },
  {
    id: '8',
    title: 'Send retirement certificates to custodial buyers',
    type: 'action_item',
    status: 'open',
    priority: 'high',
    owner: 'RND',
    dueDate: '2026-03-25',
  },
  {
    id: '9',
    title: 'Develop biocultural indicator framework for ASHA MEL',
    type: 'methodology_update',
    status: 'open',
    priority: 'medium',
    owner: 'Gregory Landua',
    dueDate: '2026-06-01',
  },
  {
    id: '10',
    title: 'Refine ToC and reporting data framework',
    type: 'action_item',
    status: 'open',
    priority: 'medium',
    owner: 'RND + FP',
    dueDate: '2026-05-30',
  },
]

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

const PRIORITY_BORDER: Record<Priority, string> = {
  high: 'border-l-red-500',
  medium: 'border-l-yellow-500',
  low: 'border-l-green-500',
}

const TYPE_COLORS: Record<RecordType, string> = {
  methodology_update: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  legal_agreement: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  retrospective: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
  action_item: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  grant_update: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  decision: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
}

const KANBAN_COLUMNS: { key: Status; label: string }[] = [
  { key: 'open', label: 'Open' },
  { key: 'in_progress', label: 'In Progress' },
  { key: 'resolved', label: 'Resolved' },
  { key: 'deferred', label: 'Deferred' },
]

type SortField = 'title' | 'type' | 'status' | 'priority' | 'owner' | 'dueDate'
type SortDir = 'asc' | 'desc'

const PRIORITY_ORDER: Record<Priority, number> = { high: 0, medium: 1, low: 2 }

function sortRecords(records: GovernanceRecord[], field: SortField, dir: SortDir) {
  return [...records].sort((a, b) => {
    let cmp = 0
    if (field === 'priority') {
      cmp = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
    } else {
      const aVal = a[field]
      const bVal = b[field]
      cmp = aVal.localeCompare(bVal)
    }
    return dir === 'asc' ? cmp : -cmp
  })
}

// ── Components ─────────────────────────────────────────────────────────────────

function TypeBadge({ type }: { type: RecordType }) {
  return (
    <Badge className={TYPE_COLORS[type]}>{TYPE_LABELS[type]}</Badge>
  )
}

function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <Badge className={PRIORITY_COLORS[priority]}>
      {priority.charAt(0).toUpperCase() + priority.slice(1)}
    </Badge>
  )
}

function KanbanCard({ record }: { record: GovernanceRecord }) {
  return (
    <Link href={`/governance/${record.id}`}>
      <Card
        className={`border-l-4 ${PRIORITY_BORDER[record.priority]} hover:bg-muted/50 transition-colors cursor-pointer`}
      >
        <CardContent className="p-4 space-y-3">
          <p className="text-sm font-medium leading-tight">{record.title}</p>
          <div className="flex flex-wrap gap-1.5">
            <TypeBadge type={record.type} />
            <PriorityBadge priority={record.priority} />
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{record.owner}</span>
            <span>{record.dueDate}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

function KanbanView({ records }: { records: GovernanceRecord[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {KANBAN_COLUMNS.map((col) => {
        const items = records.filter((r) => r.status === col.key)
        return (
          <div key={col.key} className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                {col.label}
              </h3>
              <Badge variant="secondary" className="text-xs">
                {items.length}
              </Badge>
            </div>
            <div className="space-y-3">
              {items.length === 0 ? (
                <div className="rounded-lg border border-dashed p-6 text-center text-xs text-muted-foreground">
                  No items
                </div>
              ) : (
                items.map((r) => <KanbanCard key={r.id} record={r} />)
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function SortableHeader({
  label,
  field,
  sortField,
  sortDir,
  onSort,
}: {
  label: string
  field: SortField
  sortField: SortField
  sortDir: SortDir
  onSort: (f: SortField) => void
}) {
  return (
    <TableHead
      className="cursor-pointer select-none hover:text-foreground transition-colors"
      onClick={() => onSort(field)}
    >
      <span className="inline-flex items-center gap-1">
        {label}
        {sortField === field && (
          <span className="text-xs">{sortDir === 'asc' ? '\u2191' : '\u2193'}</span>
        )}
      </span>
    </TableHead>
  )
}

function TableView({ records }: { records: GovernanceRecord[] }) {
  const [sortField, setSortField] = useState<SortField>('dueDate')
  const [sortDir, setSortDir] = useState<SortDir>('asc')

  function handleSort(field: SortField) {
    if (field === sortField) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDir('asc')
    }
  }

  const sorted = sortRecords(records, sortField, sortDir)

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <SortableHeader label="Title" field="title" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
            <SortableHeader label="Type" field="type" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
            <SortableHeader label="Status" field="status" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
            <SortableHeader label="Priority" field="priority" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
            <SortableHeader label="Owner" field="owner" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
            <SortableHeader label="Due Date" field="dueDate" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
          </TableRow>
        </TableHeader>
        <TableBody>
          {sorted.map((r) => (
            <TableRow key={r.id} className="cursor-pointer" onClick={() => window.location.href = `/governance/${r.id}`}>
              <TableCell className="font-medium max-w-[300px]">
                <Link href={`/governance/${r.id}`} className="hover:underline">
                  {r.title}
                </Link>
              </TableCell>
              <TableCell><TypeBadge type={r.type} /></TableCell>
              <TableCell>
                <Badge variant="outline">{STATUS_LABELS[r.status]}</Badge>
              </TableCell>
              <TableCell><PriorityBadge priority={r.priority} /></TableCell>
              <TableCell className="text-muted-foreground">{r.owner}</TableCell>
              <TableCell className="text-muted-foreground">{r.dueDate}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

// ── Page ───────────────────────────────────────────────────────────────────────

export default function GovernancePage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Governance Log</h1>
          <p className="text-sm text-muted-foreground">
            Track decisions, actions, and agreements across the coalition.
          </p>
        </div>
        <Button asChild>
          <Link href="/governance/new">New Record</Link>
        </Button>
      </div>

      {/* Tabs: Kanban / Table */}
      <Tabs defaultValue="kanban" className="space-y-4">
        <TabsList>
          <TabsTrigger value="kanban">Kanban</TabsTrigger>
          <TabsTrigger value="table">Table</TabsTrigger>
        </TabsList>

        <TabsContent value="kanban">
          <KanbanView records={SEED_DATA} />
        </TabsContent>

        <TabsContent value="table">
          <TableView records={SEED_DATA} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
