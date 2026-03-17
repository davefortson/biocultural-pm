'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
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

// ---------- Seed data ----------

const issuanceOptions = [
  { id: '1', label: 'Sharamentsa — 2023-2024 Beta (6,238 credits)' },
]

const transactionTypes = [
  { value: 'distributed_wallet', label: 'Distributed to Wallet' },
  { value: 'retired_custodially', label: 'Retired Custodially' },
  { value: 'listed_for_sale', label: 'Listed for Sale' },
  { value: 'sold', label: 'Sold' },
]

const paymentMethods = [
  { value: 'stripe', label: 'Stripe' },
  { value: 'web3', label: 'Web3' },
  { value: 'wire', label: 'Wire' },
  { value: 'invoice', label: 'Invoice' },
]

// ---------- Page ----------

export default function NewTransactionPage() {
  const t = useTranslations('credits')
  const router = useRouter()

  const [form, setForm] = useState({
    issuanceId: '',
    transactionType: '',
    amount: '',
    buyerName: '',
    buyerWallet: '',
    paymentMethod: '',
    paymentAmountUsd: '',
    transactionDate: '',
    certificateReference: '',
    notes: '',
  })

  const [submitted, setSubmitted] = useState(false)

  function updateField(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    // ---------- Supabase insert (commented for now) ----------
    // const supabase = createClient()
    // const { error } = await supabase
    //   .from('credit_transactions')
    //   .insert({
    //     issuance_id: form.issuanceId,
    //     transaction_type: form.transactionType,
    //     amount: parseFloat(form.amount),
    //     buyer_name: form.buyerName,
    //     buyer_wallet: form.buyerWallet || null,
    //     payment_method: form.paymentMethod,
    //     payment_amount_usd: parseFloat(form.paymentAmountUsd),
    //     transaction_date: form.transactionDate,
    //     certificate_reference: form.certificateReference || null,
    //     notes: form.notes || null,
    //   })

    console.log('New transaction submitted:', form)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <Card>
          <CardContent className="flex flex-col items-center gap-4 py-12">
            <div className="rounded-full bg-[#4FB573]/10 p-3">
              <svg
                className="h-8 w-8 text-[#4FB573]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold">{t('transactionCreated')}</h2>
            <p className="text-sm text-muted-foreground">
              {t('transactionCreatedDescription')}
            </p>
            <Button onClick={() => router.push('/credits')} variant="outline">
              {t('backToCredits')}
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">{t('newTransaction')}</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">{t('transactionDetails')}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Issuance */}
            <div className="space-y-2">
              <Label htmlFor="issuance">{t('selectIssuance')}</Label>
              <Select
                value={form.issuanceId}
                onValueChange={(v) => updateField('issuanceId', v)}
              >
                <SelectTrigger id="issuance">
                  <SelectValue placeholder={t('selectIssuancePlaceholder')} />
                </SelectTrigger>
                <SelectContent>
                  {issuanceOptions.map((opt) => (
                    <SelectItem key={opt.id} value={opt.id}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Transaction type */}
            <div className="space-y-2">
              <Label htmlFor="transactionType">{t('transactionType')}</Label>
              <Select
                value={form.transactionType}
                onValueChange={(v) => updateField('transactionType', v)}
              >
                <SelectTrigger id="transactionType">
                  <SelectValue placeholder={t('selectTypePlaceholder')} />
                </SelectTrigger>
                <SelectContent>
                  {transactionTypes.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Amount */}
            <div className="space-y-2">
              <Label htmlFor="amount">{t('amount')}</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                required
                value={form.amount}
                onChange={(e) => updateField('amount', e.target.value)}
                placeholder="0.00"
              />
            </div>

            {/* Buyer name */}
            <div className="space-y-2">
              <Label htmlFor="buyerName">{t('buyerName')}</Label>
              <Input
                id="buyerName"
                type="text"
                required
                value={form.buyerName}
                onChange={(e) => updateField('buyerName', e.target.value)}
              />
            </div>

            {/* Buyer wallet (optional) */}
            <div className="space-y-2">
              <Label htmlFor="buyerWallet">
                {t('buyerWallet')}{' '}
                <span className="text-muted-foreground">({t('optional')})</span>
              </Label>
              <Input
                id="buyerWallet"
                type="text"
                value={form.buyerWallet}
                onChange={(e) => updateField('buyerWallet', e.target.value)}
                placeholder="regen1..."
              />
            </div>

            {/* Payment method */}
            <div className="space-y-2">
              <Label htmlFor="paymentMethod">{t('paymentMethod')}</Label>
              <Select
                value={form.paymentMethod}
                onValueChange={(v) => updateField('paymentMethod', v)}
              >
                <SelectTrigger id="paymentMethod">
                  <SelectValue placeholder={t('selectMethodPlaceholder')} />
                </SelectTrigger>
                <SelectContent>
                  {paymentMethods.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Payment amount USD */}
            <div className="space-y-2">
              <Label htmlFor="paymentAmountUsd">{t('paymentAmountUsd')}</Label>
              <Input
                id="paymentAmountUsd"
                type="number"
                step="0.01"
                required
                value={form.paymentAmountUsd}
                onChange={(e) => updateField('paymentAmountUsd', e.target.value)}
                placeholder="0.00"
              />
            </div>

            {/* Transaction date */}
            <div className="space-y-2">
              <Label htmlFor="transactionDate">{t('transactionDate')}</Label>
              <Input
                id="transactionDate"
                type="date"
                required
                value={form.transactionDate}
                onChange={(e) => updateField('transactionDate', e.target.value)}
              />
            </div>

            {/* Certificate reference (optional) */}
            <div className="space-y-2">
              <Label htmlFor="certificateReference">
                {t('certificateReference')}{' '}
                <span className="text-muted-foreground">({t('optional')})</span>
              </Label>
              <Input
                id="certificateReference"
                type="text"
                value={form.certificateReference}
                onChange={(e) => updateField('certificateReference', e.target.value)}
              />
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes">{t('notes')}</Label>
              <Textarea
                id="notes"
                value={form.notes}
                onChange={(e) => updateField('notes', e.target.value)}
                rows={3}
              />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 pt-2">
              <Button type="submit">{t('submitTransaction')}</Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push('/credits')}
              >
                {t('cancel')}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
