import { createClient } from "@/lib/supabase/server"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  Send, 
  Users, 
  Clock,
  TrendingUp,
  Plus
} from "lucide-react"

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Fetch user's transactions
  const { data: transactions } = await supabase
    .from("transactions")
    .select("*")
    .eq("user_id", user?.id)
    .order("created_at", { ascending: false })
    .limit(5)

  // Fetch recipients count
  const { count: recipientsCount } = await supabase
    .from("recipients")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user?.id)

  // Calculate totals
  const totalSent = transactions?.reduce((sum, t) => sum + Number(t.send_amount), 0) || 0
  const completedCount = transactions?.filter(t => t.status === "completed").length || 0

  const stats = [
    {
      label: "Total Sent",
      value: `£${totalSent.toLocaleString()}`,
      icon: ArrowUpRight,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      label: "Transactions",
      value: transactions?.length || 0,
      icon: Clock,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      label: "Recipients",
      value: recipientsCount || 0,
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      label: "Completed",
      value: completedCount,
      icon: TrendingUp,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Welcome back!</h1>
          <p className="text-muted-foreground">Here&apos;s what&apos;s happening with your transfers</p>
        </div>
        <Link href="/dashboard/send">
          <Button size="lg" className="gap-2">
            <Send className="h-4 w-4" />
            Send Money
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-card p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-lg p-2 ${stat.bgColor}`}>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Link href="/dashboard/send">
          <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:bg-accent">
            <div className="rounded-lg bg-primary/10 p-3">
              <Send className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-medium text-foreground">Send Money</p>
              <p className="text-sm text-muted-foreground">Transfer to loved ones</p>
            </div>
          </div>
        </Link>
        <Link href="/dashboard/recipients">
          <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:bg-accent">
            <div className="rounded-lg bg-purple-100 p-3">
              <Plus className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="font-medium text-foreground">Add Recipient</p>
              <p className="text-sm text-muted-foreground">Save new contacts</p>
            </div>
          </div>
        </Link>
        <Link href="/dashboard/transactions">
          <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:bg-accent">
            <div className="rounded-lg bg-blue-100 p-3">
              <Clock className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="font-medium text-foreground">View History</p>
              <p className="text-sm text-muted-foreground">Track all transfers</p>
            </div>
          </div>
        </Link>
      </div>

      {/* Recent Transactions */}
      <div className="rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-center justify-between border-b border-border p-4">
          <h2 className="font-semibold text-foreground">Recent Transactions</h2>
          <Link href="/dashboard/transactions" className="text-sm text-primary hover:underline">
            View all
          </Link>
        </div>
        <div className="divide-y divide-border">
          {transactions && transactions.length > 0 ? (
            transactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className={`rounded-full p-2 ${
                    transaction.status === "completed" ? "bg-green-100" : "bg-yellow-100"
                  }`}>
                    <ArrowUpRight className={`h-4 w-4 ${
                      transaction.status === "completed" ? "text-green-600" : "text-yellow-600"
                    }`} />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      Sent to {transaction.receive_currency}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(transaction.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-foreground">
                    -{transaction.send_currency} {Number(transaction.send_amount).toFixed(2)}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    +{transaction.receive_currency} {Number(transaction.receive_amount).toFixed(2)}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <Clock className="h-6 w-6 text-muted-foreground" />
              </div>
              <p className="font-medium text-foreground">No transactions yet</p>
              <p className="text-sm text-muted-foreground">
                Start by sending money to your loved ones
              </p>
              <Link href="/dashboard/send">
                <Button className="mt-4">Send Money</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
