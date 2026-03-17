import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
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

const summaryStats = {
  totalIssued: 6238,
  retired: 2749,
  inWallets: 2749,
  forSale: 3489,
  totalRevenue: 151849,
  currentPrice: 24.34,
}

const issuances = [
  {
    id: '1',
    community: 'Sharamentsa',
    period: '2023-2024 Beta',
    issued: 6238,
    price: 24.34,
    totalValue: 151849,
    status: 'Verified' as const,
  },
]

const transactions = [
  {
    id: '1',
    type: 'Distributed to Wallet',
    amount: 970.75,
    value: 23628,
    method: 'Stripe',
    date: '2025-08-15',
    notes: 'Pre-finance supporters',
  },
  {
    id: '2',
    type: 'Distributed to Wallet',
    amount: 10.27,
    value: 250,
    method: 'Web3',
    date: '2025-08-15',
    notes: 'Web3 investors',
  },
  {
    id: '3',
    type: 'Distributed to Wallet',
    amount: 1768.12,
    value: 43036,
    method: 'Invoice',
    date: '2025-08-15',
    notes: 'Manual invoice',
  },
]

// ---------- Supabase queries (commented for now) ----------
// import { createClient } from '@/lib/supabase/server'
//
// const supabase = createClient()
// const { data: issuances } = await supabase
//   .from('credit_issuances')
//   .select('*')
//   .order('created_at', { ascending: false })
//
// const { data: transactions } = await supabase
//   .from('credit_transactions')
//   .select('*')
//   .order('transaction_date', { ascending: false })

// ---------- Helpers ----------

function formatNumber(n: number): string {
  return n.toLocaleString()
}

function formatCurrency(n: number): string {
  return `$${n.toLocaleString()}`
}

// ---------- Page ----------

export default async function CreditsPage() {
  const t = await getTranslations('credits')

  const stats = [
    { label: t('totalCreditsIssued'), value: formatNumber(summaryStats.totalIssued) },
    { label: t('creditsRetired'), value: formatNumber(summaryStats.retired) },
    { label: t('creditsInWallets'), value: formatNumber(summaryStats.inWallets) },
    { label: t('creditsForSale'), value: formatNumber(summaryStats.forSale) },
    { label: t('totalRevenueUsd'), value: formatCurrency(summaryStats.totalRevenue) },
    { label: t('currentPrice'), value: formatCurrency(summaryStats.currentPrice) },
  ]

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">{t('title')}</h1>
        <Button asChild>
          <Link href="/credits/new-transaction">{t('newTransaction')}</Link>
        </Button>
      </div>

      {/* Summary stats bar */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="issuances">
        <TabsList>
          <TabsTrigger value="issuances">{t('issuances')}</TabsTrigger>
          <TabsTrigger value="transactions">{t('transactions')}</TabsTrigger>
        </TabsList>

        {/* Issuances tab */}
        <TabsContent value="issuances">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('community')}</TableHead>
                    <TableHead>{t('period')}</TableHead>
                    <TableHead className="text-right">{t('issued')}</TableHead>
                    <TableHead className="text-right">{t('price')}</TableHead>
                    <TableHead className="text-right">{t('totalValue')}</TableHead>
                    <TableHead>{t('status')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {issuances.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell className="font-medium">{row.community}</TableCell>
                      <TableCell>{row.period}</TableCell>
                      <TableCell className="text-right">
                        {formatNumber(row.issued)}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatCurrency(row.price)}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatCurrency(row.totalValue)}
                      </TableCell>
                      <TableCell>
                        <Badge>{row.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Transactions tab */}
        <TabsContent value="transactions">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('type')}</TableHead>
                    <TableHead className="text-right">{t('amount')}</TableHead>
                    <TableHead className="text-right">{t('value')}</TableHead>
                    <TableHead>{t('method')}</TableHead>
                    <TableHead>{t('date')}</TableHead>
                    <TableHead>{t('notes')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell className="font-medium">{row.type}</TableCell>
                      <TableCell className="text-right">
                        {formatNumber(row.amount)}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatCurrency(row.value)}
                      </TableCell>
                      <TableCell>{row.method}</TableCell>
                      <TableCell>{row.date}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {row.notes}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
