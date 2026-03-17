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
  MapPin,
  Trees,
  User,
  Mail,
  Coins,
  ClipboardList,
  GitBranch,
  Heart,
} from "lucide-react";

// ── Seed data ───────────────────────────────────────────────────────────────

interface CreditingPeriod {
  id: string;
  label: string;
  start: string;
  end: string;
  creditsIssued: number;
  status: string;
}

interface MonitoringReport {
  id: string;
  period: string;
  date: string;
  ush: number;
  hq: number;
  credits: number;
  status: string;
}

interface CreditIssuance {
  id: string;
  batchDenom: string;
  amount: number;
  date: string;
  retired: number;
  available: number;
}

interface Investment {
  category: string;
  amount: number;
  description: string;
}

interface Contact {
  name: string;
  role: string;
  email?: string;
  organization?: string;
}

interface CommunityFull {
  id: string;
  name: string;
  nation: string;
  territory: string;
  country: string;
  status: "active" | "onboarding";
  hectares?: number;
  pipelineStage: string;
  pipelineStageId: string;
  description: string;
  creditingPeriods: CreditingPeriod[];
  monitoringReports: MonitoringReport[];
  creditIssuances: CreditIssuance[];
  investments: Investment[];
  contacts: Contact[];
}

const COMMUNITIES_DATA: Record<string, CommunityFull> = {
  sharamentsa: {
    id: "sharamentsa",
    name: "Sharamentsa",
    nation: "Achuar",
    territory: "Bajo Pastaza",
    country: "Ecuador",
    status: "active",
    hectares: 10_150,
    pipelineStage: "Credit Ready",
    pipelineStageId: "credit_ready",
    description:
      "Reference project for the Jaguar Biocultural Stewardship Credit methodology. First community to complete the full 11-stage onboarding pipeline. Located in the Bajo Pastaza region of the Ecuadorian Amazon.",
    creditingPeriods: [
      {
        id: "cp-beta",
        label: "2023-2024 Beta",
        start: "2023-06-01",
        end: "2024-06-15",
        creditsIssued: 5_709,
        status: "Verified",
      },
      {
        id: "cp-1",
        label: "2024-2025 CP1",
        start: "2024-06-15",
        end: "2025-06-15",
        creditsIssued: 0,
        status: "In Progress",
      },
    ],
    monitoringReports: [
      {
        id: "mr-beta",
        period: "2023-2024 Beta",
        date: "2024-06-15",
        ush: 9,
        hq: 4,
        credits: 5_709,
        status: "Verified",
      },
    ],
    creditIssuances: [
      {
        id: "ci-1",
        batchDenom: "C01-001-20240615-20240615-001",
        amount: 5_709,
        date: "2024-06-15",
        retired: 2_220,
        available: 3_489,
      },
    ],
    investments: [
      {
        category: "Community Infrastructure",
        amount: 15_000,
        description: "Solar panel installation for community center",
      },
      {
        category: "Education",
        amount: 8_500,
        description: "Bilingual education program support",
      },
      {
        category: "Healthcare",
        amount: 12_000,
        description: "Community health worker training and supplies",
      },
      {
        category: "Territorial Patrols",
        amount: 20_000,
        description: "Guardian patrol equipment and stipends",
      },
    ],
    contacts: [
      {
        name: "Daniel Koupermann",
        role: "Project Coordinator",
        email: "daniel@example.org",
        organization: "Fundacion Pachamama",
      },
      {
        name: "Tuntiak Katan",
        role: "Indigenous Liaison",
        organization: "CONFENIAE",
      },
      {
        name: "Gregory Landua",
        role: "Registry Lead",
        email: "gregory@regen.network",
        organization: "Regen Network",
      },
      {
        name: "Christian Aguinda",
        role: "Community Monitor",
        organization: "Sharamentsa",
      },
    ],
  },
  mapura: {
    id: "mapura",
    name: "Mapura",
    nation: "Achuar",
    territory: "Bajo Pastaza",
    country: "Ecuador",
    status: "active",
    pipelineStage: "First Monitoring",
    pipelineStageId: "first_monitoring",
    description:
      "Second community in the pipeline, following the Sharamentsa model. Currently in the first monitoring phase with patrol data collection underway.",
    creditingPeriods: [],
    monitoringReports: [],
    creditIssuances: [],
    investments: [],
    contacts: [
      {
        name: "Daniel Koupermann",
        role: "Project Coordinator",
        email: "daniel@example.org",
        organization: "Fundacion Pachamama",
      },
    ],
  },
  "sua-yusensa": {
    id: "sua-yusensa",
    name: "Sua yusensa",
    nation: "Achuar",
    territory: "Bajo Pastaza",
    country: "Ecuador",
    status: "onboarding",
    pipelineStage: "Territory Mapping",
    pipelineStageId: "territory_mapping",
    description:
      "Neighboring community with territorial limits agreed. Participatory mapping is in progress.",
    creditingPeriods: [],
    monitoringReports: [],
    creditIssuances: [],
    investments: [],
    contacts: [
      {
        name: "Tuntiak Katan",
        role: "Indigenous Liaison",
        organization: "CONFENIAE",
      },
    ],
  },
  "chirapakocha-numpaime": {
    id: "chirapakocha-numpaime",
    name: "Chirapakocha-Numpaime",
    nation: "Achuar",
    territory: "Bajo Pastaza",
    country: "Ecuador",
    status: "onboarding",
    pipelineStage: "Territory Mapping",
    pipelineStageId: "territory_mapping",
    description:
      "Recently started engagement. FPIC complete, entering mapping phase.",
    creditingPeriods: [],
    monitoringReports: [],
    creditIssuances: [],
    investments: [],
    contacts: [
      {
        name: "Tuntiak Katan",
        role: "Indigenous Liaison",
        organization: "CONFENIAE",
      },
    ],
  },
};

// ── Component ───────────────────────────────────────────────────────────────

export default function CommunityDetailPage() {
  const params = useParams();
  const communityId = params.id as string;

  const data = COMMUNITIES_DATA[communityId];

  if (!data) {
    return (
      <div className="p-6 space-y-4">
        <Link
          href="/communities"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Communities
        </Link>
        <h1 className="text-2xl font-bold">Community not found</h1>
        <p className="text-muted-foreground">
          No data found for &ldquo;{communityId}&rdquo;.
        </p>
      </div>
    );
  }

  const totalInvestment = data.investments.reduce(
    (sum, inv) => sum + inv.amount,
    0
  );

  return (
    <div className="p-6 space-y-6 max-w-5xl">
      {/* Back link */}
      <Link
        href="/communities"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Communities
      </Link>

      {/* Community profile */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl">{data.name}</CardTitle>
              <CardDescription className="mt-1 flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {data.nation} &middot; {data.territory}, {data.country}
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              {data.status === "active" ? (
                <Badge className="bg-emerald-600 text-white">Active</Badge>
              ) : (
                <Badge className="bg-amber-100 text-amber-800 border-amber-200">
                  Onboarding
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">{data.description}</p>
          <div className="flex flex-wrap gap-4 text-sm">
            {data.hectares && (
              <div className="flex items-center gap-1 text-muted-foreground">
                <Trees className="h-4 w-4" />
                {data.hectares.toLocaleString()} ha
              </div>
            )}
            <div className="flex items-center gap-1 text-muted-foreground">
              <GitBranch className="h-4 w-4" />
              Pipeline: {data.pipelineStage}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Two-column layout for related data */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Crediting periods */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Coins className="h-5 w-5" />
              Crediting Periods
            </CardTitle>
          </CardHeader>
          <CardContent>
            {data.creditingPeriods.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No crediting periods yet.
              </p>
            ) : (
              <div className="space-y-3">
                {data.creditingPeriods.map((cp) => (
                  <div
                    key={cp.id}
                    className="flex items-center justify-between border-b pb-2 last:border-0"
                  >
                    <div>
                      <div className="text-sm font-medium">{cp.label}</div>
                      <div className="text-xs text-muted-foreground">
                        {cp.start} to {cp.end}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">
                        {cp.creditsIssued.toLocaleString()} credits
                      </div>
                      <Badge
                        variant="secondary"
                        className={
                          cp.status === "Verified"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-blue-100 text-blue-800"
                        }
                      >
                        {cp.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Monitoring reports */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <ClipboardList className="h-5 w-5" />
              Monitoring Reports
            </CardTitle>
          </CardHeader>
          <CardContent>
            {data.monitoringReports.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No monitoring reports yet.
              </p>
            ) : (
              <div className="space-y-3">
                {data.monitoringReports.map((mr) => (
                  <Link
                    key={mr.id}
                    href="/monitoring"
                    className="block border rounded-md p-3 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-medium">{mr.period}</div>
                      <Badge
                        variant="secondary"
                        className="bg-emerald-100 text-emerald-800"
                      >
                        {mr.status}
                      </Badge>
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {mr.date} &middot; {mr.ush} USH &middot; {mr.hq} HQ
                      &middot; {mr.credits.toLocaleString()} credits
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Credit issuances */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Coins className="h-5 w-5" />
              Credit Issuances
            </CardTitle>
          </CardHeader>
          <CardContent>
            {data.creditIssuances.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No credits issued yet.
              </p>
            ) : (
              <div className="space-y-3">
                {data.creditIssuances.map((ci) => (
                  <Link
                    key={ci.id}
                    href="/credits"
                    className="block border rounded-md p-3 hover:bg-muted/50 transition-colors"
                  >
                    <div className="text-sm font-medium">
                      {ci.amount.toLocaleString()} credits
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Issued {ci.date}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {ci.retired.toLocaleString()} retired &middot;{" "}
                      {ci.available.toLocaleString()} available
                    </div>
                    <div className="text-xs text-muted-foreground mt-1 font-mono truncate">
                      {ci.batchDenom}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pipeline status */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <GitBranch className="h-5 w-5" />
              Pipeline Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium">{data.pipelineStage}</div>
                <div className="text-xs text-muted-foreground">
                  Current onboarding stage
                </div>
              </div>
              <Link
                href={`/pipeline/${data.id}`}
                className="text-sm text-blue-600 hover:underline"
              >
                View pipeline detail
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Community investments */}
      {data.investments.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <Heart className="h-5 w-5" />
                Community Investments
              </CardTitle>
              <div className="text-sm font-medium">
                Total: ${totalInvestment.toLocaleString()}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {data.investments.map((inv, i) => (
                <div key={i} className="border rounded-md p-3">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium">{inv.category}</div>
                    <div className="text-sm font-medium">
                      ${inv.amount.toLocaleString()}
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {inv.description}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Key personnel */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <User className="h-5 w-5" />
            Key Personnel
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.contacts.map((contact, i) => (
              <div key={i} className="border rounded-md p-3">
                <div className="text-sm font-medium">{contact.name}</div>
                <div className="text-xs text-muted-foreground">
                  {contact.role}
                </div>
                {contact.organization && (
                  <div className="text-xs text-muted-foreground">
                    {contact.organization}
                  </div>
                )}
                {contact.email && (
                  <div className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    <Mail className="h-3 w-3" />
                    {contact.email}
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
