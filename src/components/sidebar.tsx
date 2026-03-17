"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTranslations } from "next-intl"
import {
  LayoutDashboard,
  Coins,
  ScrollText,
  Activity,
  GitBranch,
  Users,
  Heart,
  Settings,
  Leaf,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/", icon: LayoutDashboard, labelKey: "dashboard" },
  { href: "/credits", icon: Coins, labelKey: "credits" },
  { href: "/governance", icon: ScrollText, labelKey: "governance" },
  { href: "/monitoring", icon: Activity, labelKey: "monitoring" },
  { href: "/pipeline", icon: GitBranch, labelKey: "pipeline" },
  { href: "/communities", icon: Users, labelKey: "communities" },
  { href: "/benefits", icon: Heart, labelKey: "benefits" },
]

export function Sidebar() {
  const pathname = usePathname()
  const t = useTranslations("common")

  function isActive(href: string) {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href)
  }

  return (
    <aside className="fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-[#0F1219] text-white">
      {/* Logo / App Name */}
      <div className="flex items-center gap-2 px-6 py-5 border-b border-white/10">
        <Leaf className="h-6 w-6 text-regen-green" />
        <div>
          <h1 className="text-lg font-semibold tracking-tight">{t("appName")}</h1>
          <p className="text-xs text-gray-400">Jaguar Stewardship Credits</p>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = isActive(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-regen-green/20 text-regen-green"
                  : "text-gray-300 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {t(item.labelKey)}
            </Link>
          )
        })}
      </nav>

      {/* Bottom: Settings */}
      <div className="border-t border-white/10 px-3 py-4">
        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
            isActive("/settings")
              ? "bg-regen-green/20 text-regen-green"
              : "text-gray-300 hover:bg-white/10 hover:text-white"
          )}
        >
          <Settings className="h-4 w-4 shrink-0" />
          {t("settings")}
        </Link>
      </div>
    </aside>
  )
}
