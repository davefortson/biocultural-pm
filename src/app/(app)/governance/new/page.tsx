'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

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

interface FormData {
  type: RecordType | ''
  titleEn: string
  titleEs: string
  status: Status | ''
  priority: Priority | ''
  descriptionEn: string
  descriptionEs: string
  owner: string
  dueDate: string
  community: string
  documentUrl: string
}

const INITIAL: FormData = {
  type: '',
  titleEn: '',
  titleEs: '',
  status: '',
  priority: '',
  descriptionEn: '',
  descriptionEs: '',
  owner: '',
  dueDate: '',
  community: '',
  documentUrl: '',
}

const TYPE_OPTIONS: { value: RecordType; label: string }[] = [
  { value: 'methodology_update', label: 'Methodology Update' },
  { value: 'legal_agreement', label: 'Legal Agreement' },
  { value: 'retrospective', label: 'Retrospective' },
  { value: 'action_item', label: 'Action Item' },
  { value: 'grant_update', label: 'Grant Update' },
  { value: 'decision', label: 'Decision' },
]

const STATUS_OPTIONS: { value: Status; label: string }[] = [
  { value: 'open', label: 'Open' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'resolved', label: 'Resolved' },
  { value: 'deferred', label: 'Deferred' },
]

const PRIORITY_OPTIONS: { value: Priority; label: string }[] = [
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
]

const COMMUNITY_OPTIONS = [
  { value: 'sharamentsa', label: 'Sharamentsa' },
  { value: 'asha', label: 'ASHA' },
  { value: 'all', label: 'All Communities' },
]

// ── Page ───────────────────────────────────────────────────────────────────────

export default function NewGovernanceRecordPage() {
  const [form, setForm] = useState<FormData>(INITIAL)

  function update<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // eslint-disable-next-line no-console
    console.log('New governance record:', form)
  }

  return (
    <div className="max-w-2xl space-y-6">
      {/* Back */}
      <Button variant="ghost" size="sm" asChild>
        <Link href="/governance" className="gap-2">
          <span aria-hidden>&larr;</span> Back to Governance Log
        </Link>
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>New Governance Record</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Record Type */}
            <div className="space-y-2">
              <Label htmlFor="type">Record Type</Label>
              <Select
                value={form.type}
                onValueChange={(v) => update('type', v as RecordType)}
              >
                <SelectTrigger id="type">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {TYPE_OPTIONS.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Title EN */}
            <div className="space-y-2">
              <Label htmlFor="titleEn">Title (EN)</Label>
              <Input
                id="titleEn"
                value={form.titleEn}
                onChange={(e) => update('titleEn', e.target.value)}
                placeholder="Enter title in English"
                required
              />
            </div>

            {/* Title ES */}
            <div className="space-y-2">
              <Label htmlFor="titleEs">Title (ES)</Label>
              <Input
                id="titleEs"
                value={form.titleEs}
                onChange={(e) => update('titleEs', e.target.value)}
                placeholder="Ingrese el titulo en espanol"
              />
            </div>

            {/* Status + Priority row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={form.status}
                  onValueChange={(v) => update('status', v as Status)}
                >
                  <SelectTrigger id="status">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUS_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="priority">Priority</Label>
                <Select
                  value={form.priority}
                  onValueChange={(v) => update('priority', v as Priority)}
                >
                  <SelectTrigger id="priority">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {PRIORITY_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Description EN */}
            <div className="space-y-2">
              <Label htmlFor="descriptionEn">Description (EN)</Label>
              <Textarea
                id="descriptionEn"
                value={form.descriptionEn}
                onChange={(e) => update('descriptionEn', e.target.value)}
                placeholder="Describe the governance item in English"
                rows={4}
              />
            </div>

            {/* Description ES */}
            <div className="space-y-2">
              <Label htmlFor="descriptionEs">Description (ES)</Label>
              <Textarea
                id="descriptionEs"
                value={form.descriptionEs}
                onChange={(e) => update('descriptionEs', e.target.value)}
                placeholder="Describa el elemento de gobernanza en espanol"
                rows={4}
              />
            </div>

            {/* Owner */}
            <div className="space-y-2">
              <Label htmlFor="owner">Owner</Label>
              <Input
                id="owner"
                value={form.owner}
                onChange={(e) => update('owner', e.target.value)}
                placeholder="e.g. RND + ERA Brazil"
                required
              />
            </div>

            {/* Due Date */}
            <div className="space-y-2">
              <Label htmlFor="dueDate">Due Date</Label>
              <Input
                id="dueDate"
                type="date"
                value={form.dueDate}
                onChange={(e) => update('dueDate', e.target.value)}
              />
            </div>

            {/* Community (optional) */}
            <div className="space-y-2">
              <Label htmlFor="community">Community (optional)</Label>
              <Select
                value={form.community}
                onValueChange={(v) => update('community', v)}
              >
                <SelectTrigger id="community">
                  <SelectValue placeholder="Select community" />
                </SelectTrigger>
                <SelectContent>
                  {COMMUNITY_OPTIONS.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Document URL (optional) */}
            <div className="space-y-2">
              <Label htmlFor="documentUrl">Document URL (optional)</Label>
              <Input
                id="documentUrl"
                type="url"
                value={form.documentUrl}
                onChange={(e) => update('documentUrl', e.target.value)}
                placeholder="https://..."
              />
            </div>

            {/* Submit */}
            <div className="flex justify-end pt-2">
              <Button type="submit">Create Record</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
