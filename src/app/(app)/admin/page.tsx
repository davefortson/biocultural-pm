'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

// ---------- Seed data (replace with Supabase queries) ----------

const users = [
  {
    id: '1',
    name: 'David Fortson',
    email: 'david@example.com',
    role: 'coordinator',
    community: null,
    status: 'active',
  },
  {
    id: '2',
    name: 'Juan Kunchikuy',
    email: 'juan@example.com',
    role: 'community_monitor',
    community: 'Sharamentsa',
    status: 'active',
  },
  {
    id: '3',
    name: 'Maria Cuji',
    email: 'maria@example.com',
    role: 'community_monitor',
    community: 'Sharamentsa',
    status: 'active',
  },
  {
    id: '4',
    name: 'Carlos Viteri',
    email: 'carlos@example.com',
    role: 'executive',
    community: null,
    status: 'active',
  },
  {
    id: '5',
    name: 'Ana Gualinga',
    email: 'ana@example.com',
    role: 'community_monitor',
    community: 'Sarayaku',
    status: 'invited',
  },
]

// ---------- Helpers ----------

const roleLabel = (role: string) => {
  switch (role) {
    case 'coordinator':
      return 'Coordinator'
    case 'community_monitor':
      return 'Community Monitor'
    case 'executive':
      return 'Executive'
    default:
      return role
  }
}

const roleVariant = (role: string) => {
  switch (role) {
    case 'coordinator':
      return 'default' as const
    case 'community_monitor':
      return 'secondary' as const
    case 'executive':
      return 'outline' as const
    default:
      return 'outline' as const
  }
}

const statusVariant = (status: string) => {
  switch (status) {
    case 'active':
      return 'default' as const
    case 'invited':
      return 'secondary' as const
    case 'disabled':
      return 'destructive' as const
    default:
      return 'outline' as const
  }
}

// ---------- Page ----------

export default function AdminPage() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteName, setInviteName] = useState('')
  const [inviteRole, setInviteRole] = useState('')
  const [inviteCommunity, setInviteCommunity] = useState('')

  const handleInvite = () => {
    // TODO: Send invite via Supabase auth + insert into user_profiles
    // const supabase = createClient()
    // await supabase.auth.admin.inviteUserByEmail(inviteEmail)
    // await supabase.from('user_profiles').insert({
    //   email: inviteEmail,
    //   full_name: inviteName,
    //   role: inviteRole,
    //   community_id: inviteCommunity || null,
    // })

    setDialogOpen(false)
    setInviteEmail('')
    setInviteName('')
    setInviteRole('')
    setInviteCommunity('')
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">User Management</h1>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>Invite User</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Invite User</DialogTitle>
              <DialogDescription>
                Send an invitation to a new user. They will receive an email to
                set up their account.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div className="space-y-2">
                <Label htmlFor="invite-email">Email</Label>
                <Input
                  id="invite-email"
                  type="email"
                  placeholder="user@example.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="invite-name">Full Name</Label>
                <Input
                  id="invite-name"
                  placeholder="Full name"
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="invite-role">Role</Label>
                <Select value={inviteRole} onValueChange={setInviteRole}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="coordinator">Coordinator</SelectItem>
                    <SelectItem value="community_monitor">Community Monitor</SelectItem>
                    <SelectItem value="executive">Executive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="invite-community">Community (optional)</Label>
                <Select value={inviteCommunity} onValueChange={setInviteCommunity}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a community" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sharamentsa">Sharamentsa</SelectItem>
                    <SelectItem value="sarayaku">Sarayaku</SelectItem>
                    <SelectItem value="pakayaku">Pakayaku</SelectItem>
                    <SelectItem value="teresa_mama">Teresa Mama</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  Required for Community Monitor role. Optional for others.
                </p>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button
                onClick={handleInvite}
                disabled={!inviteEmail || !inviteName || !inviteRole}
              >
                Send Invitation
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Access note */}
      <div className="rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
        Only coordinators with admin flag can access this page.
      </div>

      {/* Users table */}
      <Card>
        <CardHeader>
          <CardTitle>Users</CardTitle>
          <CardDescription>
            All users with access to the Biocultural PM platform.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Community</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <Badge variant={roleVariant(user.role)}>
                      {roleLabel(user.role)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {user.community ?? '\u2014'}
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusVariant(user.status)}>
                      {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
