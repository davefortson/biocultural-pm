"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface FormData {
  community: string;
  creditingPeriod: string;
  reportDate: string;
  version: string;
  preparedBy: string;
  pa: string;
  sp: string;
  mo: string;
  mm: string;
  td: string;
  ed: string;
  uspToCScore: string;
  uspToCMax: string;
  habitatArea: string;
  consolidatedArea: string;
  propertyArea: string;
  documentLink: string;
  notes: string;
}

const INITIAL: FormData = {
  community: "",
  creditingPeriod: "",
  reportDate: "",
  version: "",
  preparedBy: "",
  pa: "",
  sp: "",
  mo: "",
  mm: "",
  td: "",
  ed: "",
  uspToCScore: "",
  uspToCMax: "",
  habitatArea: "",
  consolidatedArea: "",
  propertyArea: "",
  documentLink: "",
  notes: "",
};

export default function NewMonitoringReportPage() {
  const [form, setForm] = useState<FormData>(INITIAL);

  function update(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // eslint-disable-next-line no-console
    console.log("Monitoring report submitted:", form);
  }

  return (
    <div className="min-h-screen bg-regen-darker p-6 md:p-10">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Back link + header */}
        <div>
          <Link
            href="/monitoring"
            className="text-sm text-regen-green-300 hover:text-regen-green-200 transition-colors"
          >
            &larr; Back to Reports
          </Link>
          <h1 className="text-2xl font-bold text-white mt-4">
            New Monitoring Report
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Submit a new biocultural credit monitoring report
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* ── Basic Info ────────────────────────────────────────── */}
          <Card className="bg-regen-dark border-gray-800">
            <CardHeader>
              <CardTitle className="text-lg text-white">Basic Info</CardTitle>
              <CardDescription className="text-gray-500">
                General report metadata
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label className="text-gray-300">Community</Label>
                <Select
                  value={form.community}
                  onValueChange={(v) => update("community", v)}
                >
                  <SelectTrigger className="bg-regen-darker border-gray-700 text-white">
                    <SelectValue placeholder="Select community" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sharamentsa">Sharamentsa</SelectItem>
                    <SelectItem value="achuar">Achuar</SelectItem>
                    <SelectItem value="sapara">Sapara</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-gray-300">Crediting Period</Label>
                <Select
                  value={form.creditingPeriod}
                  onValueChange={(v) => update("creditingPeriod", v)}
                >
                  <SelectTrigger className="bg-regen-darker border-gray-700 text-white">
                    <SelectValue placeholder="Select period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2023-2024-beta">
                      2023-2024 Beta
                    </SelectItem>
                    <SelectItem value="2024-2025">2024-2025</SelectItem>
                    <SelectItem value="2025-2026">2025-2026</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-gray-300">Report Date</Label>
                <Input
                  type="date"
                  value={form.reportDate}
                  onChange={(e) => update("reportDate", e.target.value)}
                  className="bg-regen-darker border-gray-700 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-gray-300">Version</Label>
                <Input
                  placeholder="e.g. 1.0"
                  value={form.version}
                  onChange={(e) => update("version", e.target.value)}
                  className="bg-regen-darker border-gray-700 text-white placeholder-gray-500"
                />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label className="text-gray-300">Prepared By</Label>
                <Input
                  placeholder="Name or team"
                  value={form.preparedBy}
                  onChange={(e) => update("preparedBy", e.target.value)}
                  className="bg-regen-darker border-gray-700 text-white placeholder-gray-500"
                />
              </div>
            </CardContent>
          </Card>

          {/* ── USH Scores ────────────────────────────────────────── */}
          <Card className="bg-regen-dark border-gray-800">
            <CardHeader>
              <CardTitle className="text-lg text-white">
                USH Scores
              </CardTitle>
              <CardDescription className="text-gray-500">
                Umbrella Species Health sub-indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 sm:grid-cols-4 gap-5">
              {(["pa", "sp", "mo", "mm"] as const).map((field) => (
                <div key={field} className="space-y-2">
                  <Label className="text-gray-300 uppercase">{field}</Label>
                  <Input
                    type="number"
                    min="0"
                    step="1"
                    value={form[field]}
                    onChange={(e) => update(field, e.target.value)}
                    className="bg-regen-darker border-gray-700 text-white"
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* ── HQ Scores ─────────────────────────────────────────── */}
          <Card className="bg-regen-dark border-gray-800">
            <CardHeader>
              <CardTitle className="text-lg text-white">HQ Scores</CardTitle>
              <CardDescription className="text-gray-500">
                Habitat Quality sub-indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-5">
              {(["td", "ed"] as const).map((field) => (
                <div key={field} className="space-y-2">
                  <Label className="text-gray-300 uppercase">{field}</Label>
                  <Input
                    type="number"
                    min="0"
                    step="1"
                    value={form[field]}
                    onChange={(e) => update(field, e.target.value)}
                    className="bg-regen-darker border-gray-700 text-white"
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* ── USpToC ────────────────────────────────────────────── */}
          <Card className="bg-regen-dark border-gray-800">
            <CardHeader>
              <CardTitle className="text-lg text-white">USpToC</CardTitle>
              <CardDescription className="text-gray-500">
                Theory of Change plan indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label className="text-gray-300">Score</Label>
                <Input
                  type="number"
                  min="0"
                  step="1"
                  value={form.uspToCScore}
                  onChange={(e) => update("uspToCScore", e.target.value)}
                  className="bg-regen-darker border-gray-700 text-white"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Max</Label>
                <Input
                  type="number"
                  min="0"
                  step="1"
                  value={form.uspToCMax}
                  onChange={(e) => update("uspToCMax", e.target.value)}
                  className="bg-regen-darker border-gray-700 text-white"
                />
              </div>
            </CardContent>
          </Card>

          {/* ── Ecosystem Structure ────────────────────────────────── */}
          <Card className="bg-regen-dark border-gray-800">
            <CardHeader>
              <CardTitle className="text-lg text-white">
                Ecosystem Structure
              </CardTitle>
              <CardDescription className="text-gray-500">
                Area measurements in hectares
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="space-y-2">
                <Label className="text-gray-300">Habitat Area (ha)</Label>
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.habitatArea}
                  onChange={(e) => update("habitatArea", e.target.value)}
                  className="bg-regen-darker border-gray-700 text-white"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">
                  Consolidated Area (ha)
                </Label>
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.consolidatedArea}
                  onChange={(e) => update("consolidatedArea", e.target.value)}
                  className="bg-regen-darker border-gray-700 text-white"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Property Area (ha)</Label>
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.propertyArea}
                  onChange={(e) => update("propertyArea", e.target.value)}
                  className="bg-regen-darker border-gray-700 text-white"
                />
              </div>
            </CardContent>
          </Card>

          {/* ── Document ───────────────────────────────────────────── */}
          <Card className="bg-regen-dark border-gray-800">
            <CardHeader>
              <CardTitle className="text-lg text-white">Document</CardTitle>
              <CardDescription className="text-gray-500">
                Upload link and additional notes
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-2">
                <Label className="text-gray-300">Document Link / Upload</Label>
                <Input
                  placeholder="https://... or upload path"
                  value={form.documentLink}
                  onChange={(e) => update("documentLink", e.target.value)}
                  className="bg-regen-darker border-gray-700 text-white placeholder-gray-500"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Notes</Label>
                <Textarea
                  placeholder="Additional context or observations..."
                  value={form.notes}
                  onChange={(e) => update("notes", e.target.value)}
                  className="bg-regen-darker border-gray-700 text-white placeholder-gray-500"
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          {/* ── Actions ────────────────────────────────────────────── */}
          <div className="flex gap-3">
            <Button type="submit">Submit Report</Button>
            <Link href="/monitoring">
              <Button
                type="button"
                variant="outline"
                className="border-gray-700 text-gray-300"
              >
                Cancel
              </Button>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
