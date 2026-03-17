"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, MapPin, Users, Target } from "lucide-react";

// ── Pipeline stages (all 11) ────────────────────────────────────────────────

interface PipelineStage {
  id: string;
  label: string;
  order: number;
  color: string;
}

const PIPELINE_STAGES: PipelineStage[] = [
  { id: "prospect", label: "Prospect", order: 0, color: "#94a3b8" },
  { id: "initial_contact", label: "Initial Contact", order: 1, color: "#a1a1aa" },
  { id: "fpic_process", label: "FPIC Process", order: 2, color: "#f59e0b" },
  { id: "territory_mapping", label: "Territory Mapping", order: 3, color: "#f97316" },
  { id: "baseline_assessment", label: "Baseline Assessment", order: 4, color: "#ef4444" },
  { id: "methodology_alignment", label: "Methodology Alignment", order: 5, color: "#d946ef" },
  { id: "registry_submission", label: "Registry Submission", order: 6, color: "#8b5cf6" },
  { id: "validation", label: "Validation", order: 7, color: "#6366f1" },
  { id: "first_monitoring", label: "First Monitoring", order: 8, color: "#3b82f6" },
  { id: "verification", label: "Verification", order: 9, color: "#22d3ee" },
  { id: "credit_ready", label: "Credit Ready", order: 10, color: "#22c55e" },
];

// ── Community seed data ─────────────────────────────────────────────────────

interface PipelineCommunity {
  id: string;
  name: string;
  nation: string;
  territory: string;
  country: string;
  stage: string;
  coordinator: string;
  notes: string;
  hectares?: number;
}

const COMMUNITIES: PipelineCommunity[] = [
  {
    id: "sharamentsa",
    name: "Sharamentsa",
    nation: "Achuar",
    territory: "Bajo Pastaza",
    country: "Ecuador",
    stage: "credit_ready",
    coordinator: "Daniel Koupermann",
    notes: "Graduated reference project. First crediting period verified.",
    hectares: 10_150,
  },
  {
    id: "mapura",
    name: "Mapura",
    nation: "Achuar",
    territory: "Bajo Pastaza",
    country: "Ecuador",
    stage: "first_monitoring",
    coordinator: "Daniel Koupermann",
    notes: "Monitoring underway. Patrol data collection in progress.",
  },
  {
    id: "sua-yusensa",
    name: "Sua yusensa",
    nation: "Achuar",
    territory: "Bajo Pastaza",
    country: "Ecuador",
    stage: "territory_mapping",
    coordinator: "Tuntiak Katan",
    notes: "Neighboring community; territorial limits agreed.",
  },
  {
    id: "chirapakocha-numpaime",
    name: "Chirapakocha-Numpaime",
    nation: "Achuar",
    territory: "Bajo Pastaza",
    country: "Ecuador",
    stage: "territory_mapping",
    coordinator: "Tuntiak Katan",
    notes: "Recently started engagement. FPIC complete, mapping phase.",
  },
];

function stageColor(stageId: string): string {
  const stage = PIPELINE_STAGES.find((s) => s.id === stageId);
  return stage?.color ?? "#94a3b8";
}

function stageOrder(stageId: string): number {
  const stage = PIPELINE_STAGES.find((s) => s.id === stageId);
  return stage?.order ?? 0;
}

// ── Component ───────────────────────────────────────────────────────────────

export default function PipelinePage() {
  const communitiesByStage = PIPELINE_STAGES.map((stage) => ({
    ...stage,
    communities: COMMUNITIES.filter((c) => c.stage === stage.id),
  }));

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Community Onboarding Pipeline
        </h1>
        <p className="text-muted-foreground mt-1">
          Track communities through the 11-stage onboarding process toward
          credit readiness.
        </p>
      </div>

      {/* Scaling milestones */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Current Scale
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">~50,000 ha</div>
            <p className="text-xs text-muted-foreground mt-1">
              Across 4 communities in Bajo Pastaza
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Target className="h-4 w-4" />
              Target 2030
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.5 million ha</div>
            <p className="text-xs text-muted-foreground mt-1">
              Expanding across the Achuar territory
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Users className="h-4 w-4" />
              Long-term Vision
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">20 million ha</div>
            <p className="text-xs text-muted-foreground mt-1">
              Sacred Headwaters initiative
            </p>
          </CardContent>
        </Card>
      </div>

      <Separator />

      {/* Kanban board */}
      <ScrollArea className="w-full">
        <div className="flex gap-4 pb-4" style={{ minWidth: "2200px" }}>
          {communitiesByStage.map((stage) => (
            <div
              key={stage.id}
              className="flex-shrink-0 w-[220px] rounded-lg bg-muted/50 border"
            >
              {/* Stage header */}
              <div className="p-3 border-b">
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: stage.color }}
                  />
                  <h3 className="text-sm font-semibold truncate">
                    {stage.label}
                  </h3>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {stage.communities.length}{" "}
                  {stage.communities.length === 1 ? "community" : "communities"}
                </p>
              </div>

              {/* Community cards */}
              <div className="p-2 space-y-2 min-h-[120px]">
                {stage.communities.length === 0 && (
                  <div className="flex items-center justify-center h-[100px] text-xs text-muted-foreground">
                    No communities
                  </div>
                )}
                {stage.communities.map((community) => (
                  <Link
                    key={community.id}
                    href={`/pipeline/${community.id}`}
                  >
                    <Card
                      className="cursor-pointer hover:shadow-md transition-shadow overflow-hidden"
                      style={{
                        borderLeft: `4px solid ${stageColor(community.stage)}`,
                      }}
                    >
                      <CardContent className="p-3 space-y-2">
                        <div className="font-medium text-sm leading-tight">
                          {community.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {community.nation} &middot; {community.territory}
                        </div>
                        {community.hectares && (
                          <div className="text-xs text-muted-foreground">
                            {community.hectares.toLocaleString()} ha
                          </div>
                        )}
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {community.notes}
                        </p>
                        <div className="flex items-center justify-between">
                          <Badge
                            variant="secondary"
                            className="text-[10px] px-1.5 py-0"
                          >
                            {community.coordinator.split(" ")[0]}
                          </Badge>
                          <ArrowRight className="h-3 w-3 text-muted-foreground" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
}
