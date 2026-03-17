import { getTranslations } from 'next-intl/server'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

// ---------- Seed data (replace with Supabase queries) ----------

const investments = [
  {
    id: '1',
    category: 'infrastructure',
    description: 'Satellite internet installation',
    amountUnits: '1 system',
    status: 'completed',
    assemblyDate: '2023-11-15',
  },
  {
    id: '2',
    category: 'infrastructure',
    description: 'Community house construction',
    amountUnits: '1 building',
    status: 'completed',
    assemblyDate: '2023-11-15',
  },
  {
    id: '3',
    category: 'infrastructure',
    description: 'Bridge construction',
    amountUnits: '1 bridge',
    status: 'in_progress',
    assemblyDate: '2024-03-20',
  },
  {
    id: '4',
    category: 'education',
    description: 'Classroom construction',
    amountUnits: '1 classroom',
    status: 'completed',
    assemblyDate: '2023-11-15',
  },
  {
    id: '5',
    category: 'education',
    description: 'Faculty housing',
    amountUnits: '1 unit',
    status: 'in_progress',
    assemblyDate: '2024-03-20',
  },
  {
    id: '6',
    category: 'ecotourism',
    description: 'Tourism center cabins',
    amountUnits: '1 project',
    status: 'planned',
    assemblyDate: '2024-03-20',
  },
  {
    id: '7',
    category: 'food_security',
    description: 'Laying hens',
    amountUnits: '100 hens',
    status: 'completed',
    assemblyDate: '2023-11-15',
  },
  {
    id: '8',
    category: 'food_security',
    description: 'Chickens distributed',
    amountUnits: '1,290 chickens',
    status: 'completed',
    assemblyDate: '2024-03-20',
  },
  {
    id: '9',
    category: 'food_security',
    description: 'School nutrition program',
    amountUnits: '1 program',
    status: 'in_progress',
    assemblyDate: '2024-03-20',
  },
  {
    id: '10',
    category: 'food_security',
    description: 'Agricultural materials distributed',
    amountUnits: '79 units',
    status: 'completed',
    assemblyDate: '2024-03-20',
  },
  {
    id: '11',
    category: 'reforestation',
    description: 'Fruit tree planting',
    amountUnits: '1,672 trees',
    status: 'completed',
    assemblyDate: '2024-03-20',
  },
  {
    id: '12',
    category: 'administration_governance',
    description: 'Founder bonus disbursement',
    amountUnits: '$8,700',
    status: 'completed',
    assemblyDate: '2023-11-15',
  },
]

const categorySummaries = [
  {
    key: 'infrastructure',
    count: 3,
    items: ['Satellite internet', 'Community house', 'Bridge'],
  },
  {
    key: 'education',
    count: 2,
    items: ['Classroom', 'Faculty housing'],
  },
  {
    key: 'ecotourism',
    count: 1,
    items: ['Tourism center cabins'],
  },
  {
    key: 'food_security',
    count: 4,
    items: ['Hens (100)', 'Chickens (1,290)', 'School program', 'Materials (79 units)'],
  },
  {
    key: 'reforestation',
    count: 1,
    items: ['1,672 fruit trees'],
  },
  {
    key: 'administration_governance',
    count: 1,
    items: ['Founder bonus ($8,700)'],
  },
]

// ---------- Helpers ----------

const statusVariant = (status: string) => {
  switch (status) {
    case 'completed':
      return 'default' as const
    case 'in_progress':
      return 'secondary' as const
    case 'planned':
      return 'outline' as const
    default:
      return 'outline' as const
  }
}

const categoryLabel = (key: string, t: (k: string) => string) => {
  const map: Record<string, string> = {
    infrastructure: t('infrastructure'),
    education: t('education'),
    ecotourism: t('ecotourism'),
    food_security: t('food_security'),
    reforestation: t('reforestation'),
    administration_governance: t('administration_governance'),
  }
  return map[key] ?? key
}

const statusLabel = (status: string, t: (k: string) => string) => {
  const map: Record<string, string> = {
    completed: t('completed'),
    in_progress: t('in_progress'),
    planned: t('planned'),
    approved: t('approved'),
  }
  return map[status] ?? status
}

// ---------- Page ----------

export default async function BenefitsPage() {
  const t = await getTranslations('benefits')
  const tc = await getTranslations('common')

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">{t('title')}</h1>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">
              Total Investment Projects
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">12</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">
              Cash Disbursed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">$8,700</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">
              Community
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">Sharamentsa</p>
            <p className="text-xs text-muted-foreground">2023-2024</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="summary">
        <TabsList>
          <TabsTrigger value="summary">{t('summaryByCategory')}</TabsTrigger>
          <TabsTrigger value="register">{t('investmentRegister')}</TabsTrigger>
          <TabsTrigger value="assemblies">{t('assemblyDecisions')}</TabsTrigger>
        </TabsList>

        {/* Summary Tab */}
        <TabsContent value="summary">
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">
              Sharamentsa 2023-2024 &mdash; Investment Categories
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categorySummaries.map((cat) => (
                <Card key={cat.key}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">
                      {categoryLabel(cat.key, t)}
                    </CardTitle>
                    <CardDescription>
                      {cat.count} {cat.count === 1 ? 'project' : 'projects'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      {cat.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Investment Register Tab */}
        <TabsContent value="register">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('category')}</TableHead>
                    <TableHead>{tc('description')}</TableHead>
                    <TableHead>{t('amount')} / {t('units')}</TableHead>
                    <TableHead>{tc('status')}</TableHead>
                    <TableHead>{t('assemblyDate')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {investments.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell>
                        <Badge variant="secondary">
                          {categoryLabel(row.category, t)}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">
                        {row.description}
                      </TableCell>
                      <TableCell>{row.amountUnits}</TableCell>
                      <TableCell>
                        <Badge variant={statusVariant(row.status)}>
                          {statusLabel(row.status, t)}
                        </Badge>
                      </TableCell>
                      <TableCell>{row.assemblyDate}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Assembly Decisions Tab */}
        <TabsContent value="assemblies">
          <Card>
            <CardHeader>
              <CardTitle>{t('assemblyDecisions')}</CardTitle>
              <CardDescription>
                Investment decisions are made collectively in community assemblies
                (asambleas). Each investment must be proposed, discussed, and
                approved by the full assembly before funds are disbursed.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-md border p-4 text-sm text-muted-foreground space-y-2">
                <p>
                  The community assembly is the highest decision-making body for
                  benefit distribution. All investment categories and specific
                  projects listed in the Investment Register were approved through
                  this process.
                </p>
                <p>
                  Assembly records, including attendance, agenda items, and
                  resolutions, are maintained in the governance log.
                </p>
              </div>
              <a
                href="/governance"
                className="inline-flex items-center text-sm font-medium text-[#4FB573] hover:underline underline-offset-4"
              >
                View related governance records &rarr;
              </a>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
