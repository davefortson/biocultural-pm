"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface MonitoringReport {
  id: string;
  community: string;
  period: string;
  date: string;
  ush: number;
  hq: number;
  uspToC: string;
  credits: number;
  status: "Verified" | "Draft" | "Under Review";
}

const SEED_REPORTS: MonitoringReport[] = [
  {
    id: "sharamentsa-2023-2024-beta",
    community: "Sharamentsa",
    period: "2023-2024 Beta",
    date: "2024-06-15",
    ush: 9,
    hq: 4,
    uspToC: "6/16",
    credits: 5709,
    status: "Verified",
  },
];

export default function MonitoringPage() {
  const [filter, setFilter] = useState("");

  const filtered = SEED_REPORTS.filter(
    (r) =>
      r.community.toLowerCase().includes(filter.toLowerCase()) ||
      r.period.toLowerCase().includes(filter.toLowerCase()) ||
      r.status.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-regen-darker p-6 md:p-10">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Monitoring Reports
            </h1>
            <p className="text-sm text-gray-400 mt-1">
              Track and manage biocultural credit monitoring reports
            </p>
          </div>
          <Link href="/monitoring/new">
            <Button>New Report</Button>
          </Link>
        </div>

        {/* Filter */}
        <div className="max-w-sm">
          <Input
            placeholder="Filter by community, period, or status..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-regen-dark border-gray-700 text-white placeholder-gray-500"
          />
        </div>

        {/* Table */}
        <div className="rounded-lg border border-gray-800 bg-regen-dark overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="border-gray-800 hover:bg-transparent">
                <TableHead className="text-gray-400">Community</TableHead>
                <TableHead className="text-gray-400">Period</TableHead>
                <TableHead className="text-gray-400">Date</TableHead>
                <TableHead className="text-gray-400 text-right">USH</TableHead>
                <TableHead className="text-gray-400 text-right">HQ</TableHead>
                <TableHead className="text-gray-400 text-right">
                  USpToC
                </TableHead>
                <TableHead className="text-gray-400 text-right">
                  Credits
                </TableHead>
                <TableHead className="text-gray-400">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow className="border-gray-800">
                  <TableCell
                    colSpan={8}
                    className="text-center text-gray-500 py-8"
                  >
                    No reports found.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((report) => (
                  <TableRow
                    key={report.id}
                    className="border-gray-800 hover:bg-regen-darker/50"
                  >
                    <TableCell>
                      <Link
                        href={`/monitoring/${report.id}`}
                        className="text-white font-medium hover:text-regen-green-300 transition-colors"
                      >
                        {report.community}
                      </Link>
                    </TableCell>
                    <TableCell className="text-gray-300">
                      {report.period}
                    </TableCell>
                    <TableCell className="text-gray-300">
                      {report.date}
                    </TableCell>
                    <TableCell className="text-gray-300 text-right">
                      {report.ush}
                    </TableCell>
                    <TableCell className="text-gray-300 text-right">
                      {report.hq}
                    </TableCell>
                    <TableCell className="text-gray-300 text-right">
                      {report.uspToC}
                    </TableCell>
                    <TableCell className="text-white font-medium text-right">
                      {report.credits.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          report.status === "Verified"
                            ? "default"
                            : report.status === "Draft"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {report.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
