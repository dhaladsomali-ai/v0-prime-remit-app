import { createClient } from "@/lib/supabase/server"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export default async function TransactionsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: transactions } = await supabase
    .from("transactions")
    .select("*")
    .eq("user_id", user?.id)
    .order("created_at", { ascending: false })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-700 border-green-200"
      case "pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "failed":
        return "bg-red-100 text-red-700 border-red-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Transaction History</h1>
          <p className="text-muted-foreground">View all your money transfers</p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search transactions..." className="pl-9" />
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
        {/* Desktop Table */}
        <div className="hidden md:block">
          <table className="w-full">
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Date</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Reference</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Sent</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Received</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Method</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {transactions && transactions.length > 0 ? (
                transactions.map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-4 text-sm">
                      {new Date(transaction.created_at).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-4 py-4 text-sm font-mono text-muted-foreground">
                      {transaction.reference || "-"}
                    </td>
                    <td className="px-4 py-4 text-sm font-medium">
                      {transaction.send_currency} {Number(transaction.send_amount).toFixed(2)}
                    </td>
                    <td className="px-4 py-4 text-sm font-medium text-green-600">
                      {transaction.receive_currency} {Number(transaction.receive_amount).toLocaleString()}
                    </td>
                    <td className="px-4 py-4 text-sm capitalize">
                      {transaction.delivery_method?.replace("_", " ")}
                    </td>
                    <td className="px-4 py-4">
                      <Badge variant="outline" className={getStatusColor(transaction.status)}>
                        {transaction.status}
                      </Badge>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center">
                    <div className="flex flex-col items-center">
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                        <ArrowUpRight className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <p className="font-medium text-foreground">No transactions yet</p>
                      <p className="text-sm text-muted-foreground">Your transfer history will appear here</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden divide-y divide-border">
          {transactions && transactions.length > 0 ? (
            transactions.map((transaction) => (
              <div key={transaction.id} className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">
                    {new Date(transaction.created_at).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                  <Badge variant="outline" className={getStatusColor(transaction.status)}>
                    {transaction.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">
                      -{transaction.send_currency} {Number(transaction.send_amount).toFixed(2)}
                    </p>
                    <p className="text-sm text-green-600">
                      +{transaction.receive_currency} {Number(transaction.receive_amount).toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground capitalize">
                      {transaction.delivery_method?.replace("_", " ")}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 text-center">
              <div className="mb-4 mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <ArrowUpRight className="h-6 w-6 text-muted-foreground" />
              </div>
              <p className="font-medium text-foreground">No transactions yet</p>
              <p className="text-sm text-muted-foreground">Your transfer history will appear here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
