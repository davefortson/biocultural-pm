"use client"

import { useRouter } from "next/navigation"
import { useLocale } from "next-intl"

export function LanguageToggle() {
  const router = useRouter()
  const locale = useLocale()

  function toggleLocale() {
    const newLocale = locale === "en" ? "es" : "en"
    document.cookie = `locale=${newLocale};path=/;max-age=31536000`
    router.refresh()
  }

  return (
    <button
      onClick={toggleLocale}
      className="inline-flex items-center justify-center rounded-md px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors border border-gray-200"
    >
      {locale === "en" ? "ES" : "EN"}
    </button>
  )
}
