import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MapPin, Trees, Users } from "lucide-react";

// ── Seed data ───────────────────────────────────────────────────────────────

interface Community {
  id: string;
  name: string;
  nation: string;
  territory: string;
  country: string;
  status: "active" | "onboarding";
  hectares?: number;
  pipelineStage: string;
  description: string;
}

const COMMUNITIES: Community[] = [
  {
    id: "sharamentsa",
    name: "Sharamentsa",
    nation: "Achuar",
    territory: "Bajo Pastaza",
    country: "Ecuador",
    status: "active",
    hectares: 10_150,
    pipelineStage: "Credit Ready",
    description:
      "Reference project for the Jaguar BSC methodology. First crediting period verified.",
  },
  {
    id: "mapura",
    name: "Mapura",
    nation: "Achuar",
    territory: "Bajo Pastaza",
    country: "Ecuador",
    status: "active",
    pipelineStage: "First Monitoring",
    description:
      "Second community in pipeline. Monitoring phase active with patrol data collection underway.",
  },
  {
    id: "sua-yusensa",
    name: "Sua yusensa",
    nation: "Achuar",
    territory: "Bajo Pastaza",
    country: "Ecuador",
    status: "onboarding",
    pipelineStage: "Territory Mapping",
    description:
      "Neighboring community with territorial limits agreed. Participatory mapping in progress.",
  },
  {
    id: "chirapakocha-numpaime",
    name: "Chirapakocha-Numpaime",
    nation: "Achuar",
    territory: "Bajo Pastaza",
    country: "Ecuador",
    status: "onboarding",
    pipelineStage: "Territory Mapping",
    description:
      "Recently started engagement. FPIC complete, entering mapping phase.",
  },
];

// ── Component ───────────────────────────────────────────────────────────────

export default function CommunitiesPage() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Communities</h1>
        <p className="text-muted-foreground mt-1">
          All communities participating in the Jaguar Biocultural Stewardship
          Credit Program.
        </p>
      </div>

      {/* Summary bar */}
      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Users className="h-4 w-4" />
          <span>{COMMUNITIES.length} communities</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
          <span>
            {COMMUNITIES.filter((c) => c.status === "active").length} active
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-2 h-2 rounded-full bg-amber-400" />
          <span>
            {COMMUNITIES.filter((c) => c.status === "onboarding").length}{" "}
            onboarding
          </span>
        </div>
      </div>

      {/* Grid of cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {COMMUNITIES.map((community) => (
          <Link key={community.id} href={`/communities/${community.id}`}>
            <Card className="h-full cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{community.name}</CardTitle>
                  {community.status === "active" ? (
                    <Badge className="bg-emerald-600 text-white">Active</Badge>
                  ) : (
                    <Badge className="bg-amber-100 text-amber-800 border-amber-200">
                      Onboarding
                    </Badge>
                  )}
                </div>
                <CardDescription className="flex items-center gap-1">
                  {community.nation} &middot; {community.territory},{" "}
                  {community.country}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  {community.description}
                </p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  {community.hectares && (
                    <div className="flex items-center gap-1">
                      <Trees className="h-3 w-3" />
                      {community.hectares.toLocaleString()} ha
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {community.pipelineStage}
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
