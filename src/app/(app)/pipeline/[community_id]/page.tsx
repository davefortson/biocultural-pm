"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Clock,
  AlertTriangle,
  User,
} from "lucide-react";

// ── Data ────────────────────────────────────────────────────────────────────

interface StageHistoryEntry {
  stage: string;
  label: string;
  startedAt: string;
  completedAt?: string;
  notes?: string;
}

interface CommunityDetail {
  id: string;
  name: string;
  nation: string;
  territory: string;
  country: string;
  currentStage: string;
  currentStageLabel: string;
  coordinator: string;
  stageStarted: string;
  stageTarget: string;
  blockers: string[];
  notes: string;
  hectares?: number;
  history: StageHistoryEntry[];
}

const COMMUNITIES_DATA: Record<string, CommunityDetail> = {
  sharamentsa: {
    id: "sharamentsa",
    name: "Sharamentsa",
    nation: "Achuar",
    territory: "Bajo Pastaza",
    country: "Ecuador",
    currentStage: "credit_ready",
    currentStageLabel: "Credit Ready",
    coordinator: "Daniel Koupermann",
    stageStarted: "2024-06-15",
    stageTarget: "2024-12-31",
    blockers: [],
    notes:
      "First community to complete the full pipeline. Reference project for the Jaguar BSC methodology. Beta crediting period verified June 2024.",
    hectares: 10_150,
    history: [
      {
        stage: "prospect",
        label: "Prospect",
        startedAt: "2019-01-01",
        completedAt: "2019-03-15",
        notes: "Identified through Fundacion Pachamama partnership.",
      },
      {
        stage: "initial_contact",
        label: "Initial Contact",
        startedAt: "2019-03-15",
        completedAt: "2019-06-01",
        notes: "Initial meetings with community leadership.",
      },
      {
        stage: "fpic_process",
        label: "FPIC Process",
        startedAt: "2019-06-01",
        completedAt: "2020-02-01",
        notes: "Full FPIC process completed. Community assembly approved participation.",
      },
      {
        stage: "territory_mapping",
        label: "Territory Mapping",
        startedAt: "2020-02-01",
        completedAt: "2020-09-01",
        notes: "Participatory mapping completed. 10,150 ha territory delineated.",
      },
      {
        stage: "baseline_assessment",
        label: "Baseline Assessment",
        startedAt: "2020-09-01",
        completedAt: "2021-06-01",
        notes: "Baseline ecological and social assessments completed.",
      },
      {
        stage: "methodology_alignment",
        label: "Methodology Alignment",
        startedAt: "2021-06-01",
        completedAt: "2022-03-01",
        notes: "Jaguar BSC methodology developed and aligned with Regen Registry.",
      },
      {
        stage: "registry_submission",
        label: "Registry Submission",
        startedAt: "2022-03-01",
        completedAt: "2022-12-01",
        notes: "Submitted to Regen Registry. Documentation reviewed.",
      },
      {
        stage: "validation",
        label: "Validation",
        startedAt: "2022-12-01",
        completedAt: "2023-06-01",
        notes: "Third-party validation completed.",
      },
      {
        stage: "first_monitoring",
        label: "First Monitoring",
        startedAt: "2023-06-01",
        completedAt: "2024-06-15",
        notes: "Beta monitoring period. 9 USH, 4 HQ indicators tracked.",
      },
      {
        stage: "verification",
        label: "Verification",
        startedAt: "2024-03-01",
        completedAt: "2024-06-15",
        notes: "Verification completed. 5,709 credits issued.",
      },
      {
        stage: "credit_ready",
        label: "Credit Ready",
        startedAt: "2024-06-15",
        notes: "Graduated. Credits available on Regen Registry.",
      },
    ],
  },
  mapura: {
    id: "mapura",
    name: "Mapura",
    nation: "Achuar",
    territory: "Bajo Pastaza",
    country: "Ecuador",
    currentStage: "first_monitoring",
    currentStageLabel: "First Monitoring",
    coordinator: "Daniel Koupermann",
    stageStarted: "2024-01-15",
    stageTarget: "2025-06-30",
    blockers: ["Patrol data collection behind schedule due to seasonal flooding"],
    notes:
      "Second community in pipeline. Following Sharamentsa model. Monitoring phase active.",
    history: [
      {
        stage: "prospect",
        label: "Prospect",
        startedAt: "2020-06-01",
        completedAt: "2020-09-01",
      },
      {
        stage: "initial_contact",
        label: "Initial Contact",
        startedAt: "2020-09-01",
        completedAt: "2021-01-01",
      },
      {
        stage: "fpic_process",
        label: "FPIC Process",
        startedAt: "2021-01-01",
        completedAt: "2021-09-01",
      },
      {
        stage: "territory_mapping",
        label: "Territory Mapping",
        startedAt: "2021-09-01",
        completedAt: "2022-06-01",
      },
      {
        stage: "baseline_assessment",
        label: "Baseline Assessment",
        startedAt: "2022-06-01",
        completedAt: "2023-03-01",
      },
      {
        stage: "methodology_alignment",
        label: "Methodology Alignment",
        startedAt: "2023-03-01",
        completedAt: "2023-06-01",
      },
      {
        stage: "registry_submission",
        label: "Registry Submission",
        startedAt: "2023-06-01",
        completedAt: "2023-09-01",
      },
      {
        stage: "validation",
        label: "Validation",
        startedAt: "2023-09-01",
        completedAt: "2024-01-15",
      },
      {
        stage: "first_monitoring",
        label: "First Monitoring",
        startedAt: "2024-01-15",
        notes: "In progress.",
      },
    ],
  },
  "sua-yusensa": {
    id: "sua-yusensa",
    name: "Sua yusensa",
    nation: "Achuar",
    territory: "Bajo Pastaza",
    country: "Ecuador",
    currentStage: "territory_mapping",
    currentStageLabel: "Territory Mapping",
    coordinator: "Tuntiak Katan",
    stageStarted: "2024-09-01",
    stageTarget: "2025-06-30",
    blockers: ["Boundary agreement with neighboring community pending review"],
    notes: "Neighboring community; territorial limits agreed. Participatory mapping in progress.",
    history: [
      {
        stage: "prospect",
        label: "Prospect",
        startedAt: "2023-06-01",
        completedAt: "2023-09-01",
      },
      {
        stage: "initial_contact",
        label: "Initial Contact",
        startedAt: "2023-09-01",
        completedAt: "2024-03-01",
      },
      {
        stage: "fpic_process",
        label: "FPIC Process",
        startedAt: "2024-03-01",
        completedAt: "2024-09-01",
        notes: "FPIC completed. Community assembly voted in favor.",
      },
      {
        stage: "territory_mapping",
        label: "Territory Mapping",
        startedAt: "2024-09-01",
        notes: "In progress.",
      },
    ],
  },
  "chirapakocha-numpaime": {
    id: "chirapakocha-numpaime",
    name: "Chirapakocha-Numpaime",
    nation: "Achuar",
    territory: "Bajo Pastaza",
    country: "Ecuador",
    currentStage: "territory_mapping",
    currentStageLabel: "Territory Mapping",
    coordinator: "Tuntiak Katan",
    stageStarted: "2024-10-01",
    stageTarget: "2025-09-30",
    blockers: [],
    notes: "Recently started engagement. FPIC complete, mapping phase begun.",
    history: [
      {
        stage: "prospect",
        label: "Prospect",
        startedAt: "2023-09-01",
        completedAt: "2024-01-01",
      },
      {
        stage: "initial_contact",
        label: "Initial Contact",
        startedAt: "2024-01-01",
        completedAt: "2024-05-01",
      },
      {
        stage: "fpic_process",
        label: "FPIC Process",
        startedAt: "2024-05-01",
        completedAt: "2024-10-01",
        notes: "FPIC completed successfully.",
      },
      {
        stage: "territory_mapping",
        label: "Territory Mapping",
        startedAt: "2024-10-01",
        notes: "In progress.",
      },
    ],
  },
};

// ── Helper ──────────────────────────────────────────────────────────────────

function statusBadge(stage: string) {
  const lateStages = [
    "first_monitoring",
    "verification",
    "credit_ready",
  ];
  if (stage === "credit_ready")
    return <Badge className="bg-emerald-600 text-white">Credit Ready</Badge>;
  if (lateStages.includes(stage))
    return <Badge className="bg-blue-600 text-white">Advanced</Badge>;
  return (
    <Badge variant="secondary" className="bg-amber-100 text-amber-800">
      Onboarding
    </Badge>
  );
}

// ── Component ───────────────────────────────────────────────────────────────

export default function PipelineDetailPage() {
  const params = useParams();
  const communityId = params.community_id as string;

  const data = COMMUNITIES_DATA[communityId];

  if (!data) {
    return (
      <div className="p-6 space-y-4">
        <Link
          href="/pipeline"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Pipeline
        </Link>
        <h1 className="text-2xl font-bold">Community not found</h1>
        <p className="text-muted-foreground">
          No pipeline data found for &ldquo;{communityId}&rdquo;.
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      {/* Back link */}
      <Link
        href="/pipeline"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Pipeline
      </Link>

      {/* Community profile card */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl">{data.name}</CardTitle>
              <CardDescription className="mt-1">
                {data.nation} &middot; {data.territory}, {data.country}
                {data.hectares && ` &middot; ${data.hectares.toLocaleString()} ha`}
              </CardDescription>
            </div>
            {statusBadge(data.currentStage)}
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{data.notes}</p>
        </CardContent>
      </Card>

      {/* Current stage details */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Current Stage</CardTitle>
          <CardDescription>{data.currentStageLabel}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div>
              <div className="text-muted-foreground">Started</div>
              <div className="font-medium">{data.stageStarted}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Target</div>
              <div className="font-medium">{data.stageTarget}</div>
            </div>
            <div>
              <div className="text-muted-foreground flex items-center gap-1">
                <User className="h-3 w-3" /> Assigned to
              </div>
              <div className="font-medium">{data.coordinator}</div>
            </div>
          </div>

          {data.blockers.length > 0 && (
            <>
              <Separator />
              <div>
                <div className="text-sm font-medium text-destructive flex items-center gap-1 mb-2">
                  <AlertTriangle className="h-4 w-4" /> Blockers
                </div>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  {data.blockers.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Stage history timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Stage History</CardTitle>
          <CardDescription>
            Progression through onboarding stages
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative ml-4">
            {/* Vertical line */}
            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border" />

            <div className="space-y-6">
              {data.history.map((entry, i) => {
                const isComplete = !!entry.completedAt;
                const isCurrent =
                  !entry.completedAt && i === data.history.length - 1;

                return (
                  <div key={entry.stage} className="relative flex gap-4">
                    {/* Icon */}
                    <div className="flex-shrink-0 relative z-10">
                      {isComplete ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      ) : isCurrent ? (
                        <Clock className="h-4 w-4 text-blue-600" />
                      ) : (
                        <Circle className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 -mt-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">
                          {entry.label}
                        </span>
                        {isCurrent && (
                          <Badge
                            variant="secondary"
                            className="text-[10px] px-1.5 py-0 bg-blue-100 text-blue-800"
                          >
                            Current
                          </Badge>
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {entry.startedAt}
                        {entry.completedAt && ` — ${entry.completedAt}`}
                      </div>
                      {entry.notes && (
                        <p className="text-xs text-muted-foreground mt-1">
                          {entry.notes}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notes section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Notes</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{data.notes}</p>
          {data.currentStage === "credit_ready" && (
            <p className="text-sm text-muted-foreground mt-2">
              This community has graduated through the full pipeline and serves
              as the reference project for the Jaguar Biocultural Stewardship
              Credit methodology.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
