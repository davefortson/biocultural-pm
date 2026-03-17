import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Sidebar } from "@/components/sidebar"
import { Topbar } from "@/components/topbar"

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  let userEmail: string | undefined = "demo@biocultural.pm"
  let userName: string | undefined = "Demo User"

  // If Supabase is configured, enforce auth
  if (supabaseUrl && supabaseAnonKey) {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      redirect("/login")
    }

    userEmail = user.email
    userName = undefined

    // Fetch user profile
    const { data: profile } = await supabase
      .from("user_profiles")
      .select("full_name, role")
      .eq("id", user.id)
      .single()

    userName = profile?.full_name ?? undefined
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Topbar
        title="Biocultural PM"
        userEmail={userEmail}
        userName={userName}
      />
      <main className="ml-64 pt-16 p-6 min-h-screen">
        {children}
      </main>
    </div>
  )
}
