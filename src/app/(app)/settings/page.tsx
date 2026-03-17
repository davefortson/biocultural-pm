'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function SettingsPage() {
  const [displayName, setDisplayName] = useState('David Fortson')
  const [language, setLanguage] = useState<'en' | 'es'>('en')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  // Read-only email from auth (placeholder)
  const email = 'david@example.com'

  const handleSave = async () => {
    setSaving(true)
    setSaved(false)

    // Set language preference cookie
    document.cookie = `NEXT_LOCALE=${language};path=/;max-age=31536000`

    // TODO: Update user_profiles via Supabase
    // const supabase = createClient()
    // await supabase.from('user_profiles').update({
    //   full_name: displayName,
    //   language_preference: language,
    // }).eq('id', userId)

    // Simulate save delay
    await new Promise((resolve) => setTimeout(resolve, 500))
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
      </div>

      {/* Profile section */}
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Manage your display name and account information.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="display-name">Display Name</Label>
            <Input
              id="display-name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              value={email}
              disabled
              className="bg-muted"
            />
            <p className="text-xs text-muted-foreground">
              Email is managed through authentication and cannot be changed here.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Language preference */}
      <Card>
        <CardHeader>
          <CardTitle>Language Preference</CardTitle>
          <CardDescription>
            Choose your preferred language for the interface.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="language"
                value="en"
                checked={language === 'en'}
                onChange={() => setLanguage('en')}
                className="h-4 w-4 accent-[#4FB573]"
              />
              <span className="text-sm font-medium">English</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="language"
                value="es"
                checked={language === 'es'}
                onChange={() => setLanguage('es')}
                className="h-4 w-4 accent-[#4FB573]"
              />
              <span className="text-sm font-medium">Español</span>
            </label>
          </div>
        </CardContent>
      </Card>

      {/* Save */}
      <div className="flex items-center gap-4">
        <Button onClick={handleSave} disabled={saving}>
          {saving ? 'Saving...' : 'Save Changes'}
        </Button>
        {saved && (
          <span className="text-sm text-[#4FB573] font-medium">
            Settings saved successfully.
          </span>
        )}
      </div>
    </div>
  )
}
