import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

/* ── Seed data ─────────────────────────────────────────────────────── */

const REPORT = {
  id: "sharamentsa-2023-2024-beta",
  community: "Sharamentsa",
  period: "2023-2024 Beta",
  date: "2024-06-15",
  version: "1.0",
  preparedBy: "USp Monitoring Team",
  status: "Verified" as const,
  documentLink: "#",

  ush: { pa: 2, sp: 2, mo: 0, mm: 5, total: 9, factor: 0.5 },
  hq: { td: 1, ed: 3, total: 4, factor: 0.5 },
  uspToC: { score: 6, max: 16, factor: 0.69 },

  habitatArea: 10150,
  credits: 5709,
  creditPrice: 24.34,
  totalProjectCost: 151849,
};

/* ── Helpers ───────────────────────────────────────────────────────── */

function ProgressBar({
  value,
  max,
  label,
}: {
  value: number;
  max: number;
  label: string;
}) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span className="text-gray-400">{label}</span>
        <span className="text-white font-medium">{value}</span>
      </div>
      <div className="h-2 rounded-full bg-gray-700 overflow-hidden">
        <div
          className="h-full rounded-full bg-regen-green transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function ScoreChip({
  label,
  value,
  maxValue,
}: {
  label: string;
  value: number;
  maxValue?: number;
}) {
  return (
    <div className="flex flex-col items-center rounded-lg bg-regen-darker px-4 py-3 min-w-[64px]">
      <span className="text-xs text-gray-500 uppercase tracking-wide">
        {label}
      </span>
      <span className="text-xl font-bold text-white mt-1">{value}</span>
      {maxValue !== undefined && (
        <span className="text-xs text-gray-500">/ {maxValue}</span>
      )}
    </div>
  );
}

/* ── Page ──────────────────────────────────────────────────────────── */

export default function MonitoringDetailPage() {
  const r = REPORT;
  const avgFactor = (r.ush.factor + r.hq.factor + r.uspToC.factor) / 3;

  return (
    <div className="min-h-screen bg-regen-darker p-6 md:p-10">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Back link + header */}
        <div>
          <Link
            href="/monitoring"
            className="text-sm text-regen-green-300 hover:text-regen-green-200 transition-colors"
          >
            &larr; Back to Reports
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-4">
            <div>
              <h1 className="text-2xl font-bold text-white">
                {r.community} &mdash; {r.period}
              </h1>
              <p className="text-sm text-gray-400 mt-1">
                Monitoring Report Detail
              </p>
            </div>
            <Badge
              variant={r.status === "Verified" ? "default" : "secondary"}
              className="self-start sm:self-auto text-sm px-3 py-1"
            >
              {r.status}
            </Badge>
          </div>
        </div>

        {/* Metadata bar */}
        <Card className="bg-regen-dark border-gray-800">
          <CardContent className="p-4 flex flex-wrap gap-x-8 gap-y-2 text-sm">
            <div>
              <span className="text-gray-500">Report Date</span>
              <p className="text-white">{r.date}</p>
            </div>
            <div>
              <span className="text-gray-500">Version</span>
              <p className="text-white">{r.version}</p>
            </div>
            <div>
              <span className="text-gray-500">Prepared By</span>
              <p className="text-white">{r.preparedBy}</p>
            </div>
            <div>
              <span className="text-gray-500">Document</span>
              <p>
                <a
                  href={r.documentLink}
                  className="text-regen-green-300 hover:underline"
                >
                  View Document
                </a>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Score cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* USH */}
          <Card className="bg-regen-dark border-gray-800">
            <CardHeader>
              <CardTitle className="text-lg text-white">
                Umbrella Species Health (USH)
              </CardTitle>
              <CardDescription className="text-gray-500">
                Composite score from four sub-indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex flex-wrap gap-3">
                <ScoreChip label="PA" value={r.ush.pa} />
                <ScoreChip label="SP" value={r.ush.sp} />
                <ScoreChip label="MO" value={r.ush.mo} />
                <ScoreChip label="MM" value={r.ush.mm} />
              </div>
              <ProgressBar
                value={r.ush.total}
                max={18}
                label="USH Total"
              />
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">USH Factor</span>
                <span className="text-regen-green font-semibold">
                  {r.ush.factor.toFixed(2)}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* HQ */}
          <Card className="bg-regen-dark border-gray-800">
            <CardHeader>
              <CardTitle className="text-lg text-white">
                Habitat Quality (HQ)
              </CardTitle>
              <CardDescription className="text-gray-500">
                Tree density and ecosystem diversity
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex flex-wrap gap-3">
                <ScoreChip label="TD" value={r.hq.td} />
                <ScoreChip label="ED" value={r.hq.ed} />
              </div>
              <ProgressBar value={r.hq.total} max={8} label="HQ Total" />
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">HQ Factor</span>
                <span className="text-regen-green font-semibold">
                  {r.hq.factor.toFixed(2)}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* USpToC */}
          <Card className="bg-regen-dark border-gray-800">
            <CardHeader>
              <CardTitle className="text-lg text-white">
                Theory of Change (USpToC)
              </CardTitle>
              <CardDescription className="text-gray-500">
                Plan Indicators achieved out of maximum
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex flex-wrap gap-3">
                <ScoreChip
                  label="PI"
                  value={r.uspToC.score}
                  maxValue={r.uspToC.max}
                />
              </div>
              <ProgressBar
                value={r.uspToC.score}
                max={r.uspToC.max}
                label={`USpToC Score (${Math.round((r.uspToC.score / r.uspToC.max) * 100)}% of max)`}
              />
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">USpToC Factor</span>
                <span className="text-regen-green font-semibold">
                  {r.uspToC.factor.toFixed(2)}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Credit Output */}
          <Card className="bg-regen-dark border-gray-800">
            <CardHeader>
              <CardTitle className="text-lg text-white">
                Credit Output
              </CardTitle>
              <CardDescription className="text-gray-500">
                Calculated biocultural credits for this period
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Habitat Area</span>
                <span className="text-white font-medium">
                  {r.habitatArea.toLocaleString()} ha
                </span>
              </div>

              {/* Formula */}
              <div className="rounded-lg bg-regen-darker p-4 space-y-2">
                <p className="text-xs text-gray-500 uppercase tracking-wide">
                  Formula
                </p>
                <p className="text-sm text-gray-300 font-mono">
                  {r.habitatArea.toLocaleString()} &times; (({r.ush.factor.toFixed(2)} + {r.hq.factor.toFixed(2)} + {r.uspToC.factor.toFixed(2)}) / 3) = {r.credits.toLocaleString()} credits
                </p>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Total Credits</span>
                  <span className="text-2xl font-bold text-regen-green">
                    {r.credits.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Credit Price</span>
                  <span className="text-white font-medium">
                    ${r.creditPrice.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-gray-700 pt-2">
                  <span className="text-gray-400">Total Project Cost</span>
                  <span className="text-white font-semibold">
                    ${r.totalProjectCost.toLocaleString()}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Calculator note */}
        <div className="rounded-lg bg-regen-dark border border-gray-800 px-5 py-4 text-sm text-gray-400">
          <span className="font-medium text-gray-300">Note:</span> The USp
          Credit Calculator spreadsheet remains the source of truth for credit
          math.
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Link href="/monitoring">
            <Button variant="outline" className="border-gray-700 text-gray-300">
              Back to List
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
