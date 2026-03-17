import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Sidebar } from "@/components/sidebar"
import { Topbar } from "@/components/topbar"

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  // Fetch user profile
  const { data: profile } = await supabase
    .from("user_profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single()

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Topbar
        title="Biocultural PM"
        userEmail={user.email}
        userName={profile?.full_name ?? undefined}
      />
      <main className="ml-64 pt-16 p-6 min-h-screen">
        {children}
      </main>
    </div>
  )
}
