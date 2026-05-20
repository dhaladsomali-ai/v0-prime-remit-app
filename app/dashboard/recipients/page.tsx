import { createClient } from "@/lib/supabase/server"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Plus, Users, Phone, Building2, Smartphone, Wallet } from "lucide-react"

export default async function RecipientsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: recipients } = await supabase
    .from("recipients")
    .select("*")
    .eq("user_id", user?.id)
    .order("created_at", { ascending: false })

  const getMethodIcon = (method: string) => {
    switch (method) {
      case "bank":
        return Building2
      case "mobile":
        return Smartphone
      case "cash":
        return Wallet
      default:
        return Building2
    }
  }

  const countryFlags: Record<string, string> = {
    NG: "🇳🇬", GH: "🇬🇭", KE: "🇰🇪", ZA: "🇿🇦", IN: "🇮🇳",
    PK: "🇵🇰", BD: "🇧🇩", PH: "🇵🇭", SO: "🇸🇴", ET: "🇪🇹",
    UG: "🇺🇬", TZ: "🇹🇿", SN: "🇸🇳", CM: "🇨🇲", RW: "🇷🇼",
    ZW: "🇿🇼", ZM: "🇿🇲", MW: "🇲🇼", MZ: "🇲🇿", CI: "🇨🇮",
    ML: "🇲🇱", BF: "🇧🇫", NE: "🇳🇪", GM: "🇬🇲", SL: "🇸🇱",
    LR: "🇱🇷", DJ: "🇩🇯", ER: "🇪🇷", EG: "🇪🇬", MA: "🇲🇦",
    LK: "🇱🇰", NP: "🇳🇵", VN: "🇻🇳", ID: "🇮🇩", MY: "🇲🇾",
    TH: "🇹🇭", MM: "🇲🇲", AF: "🇦🇫",
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Recipients</h1>
          <p className="text-muted-foreground">Manage your saved recipients</p>
        </div>
        <Link href="/dashboard/send">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Recipient
          </Button>
        </Link>
      </div>

      {recipients && recipients.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recipients.map((recipient) => {
            const MethodIcon = getMethodIcon(recipient.delivery_method)
            return (
              <div
                key={recipient.id}
                className="rounded-xl border border-border bg-card p-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-lg">
                      {countryFlags[recipient.country] || "🌍"}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{recipient.full_name}</p>
                      <p className="text-sm text-muted-foreground">{recipient.country}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  {recipient.phone && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="h-4 w-4" />
                      {recipient.phone}
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MethodIcon className="h-4 w-4" />
                    <span className="capitalize">{recipient.delivery_method?.replace("_", " ")}</span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-border">
                  <Link href={`/dashboard/send?recipient=${recipient.id}`}>
                    <Button variant="outline" size="sm" className="w-full">
                      Send Money
                    </Button>
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="rounded-xl border border-border bg-card p-12 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <Users className="h-8 w-8 text-muted-foreground" />
          </div>
          <h2 className="text-lg font-semibold text-foreground">No recipients yet</h2>
          <p className="mt-2 text-muted-foreground">
            Add recipients to quickly send money to your loved ones
          </p>
          <Link href="/dashboard/send">
            <Button className="mt-6 gap-2">
              <Plus className="h-4 w-4" />
              Add Your First Recipient
            </Button>
          </Link>
        </div>
      )}
    </div>
  )
}
