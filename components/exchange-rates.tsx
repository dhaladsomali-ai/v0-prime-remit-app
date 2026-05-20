"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

type ExchangeRate = {
  country: string
  currency: string
  flag: string
  rate: number
  change: number
}

const exchangeRates: ExchangeRate[] = [
  { country: "Nigeria", currency: "NGN", flag: "🇳🇬", rate: 1950.50, change: 0.5 },
  { country: "Ghana", currency: "GHS", flag: "🇬🇭", rate: 15.85, change: -0.2 },
  { country: "Kenya", currency: "KES", flag: "🇰🇪", rate: 169.25, change: 0.3 },
  { country: "South Africa", currency: "ZAR", flag: "🇿🇦", rate: 23.45, change: -0.1 },
  { country: "India", currency: "INR", flag: "🇮🇳", rate: 105.60, change: 0.2 },
  { country: "Pakistan", currency: "PKR", flag: "🇵🇰", rate: 365.40, change: 0.4 },
  { country: "Bangladesh", currency: "BDT", flag: "🇧🇩", rate: 139.80, change: 0.1 },
  { country: "Philippines", currency: "PHP", flag: "🇵🇭", rate: 73.25, change: -0.3 },
  { country: "Ethiopia", currency: "ETB", flag: "🇪🇹", rate: 145.30, change: 0.6 },
  { country: "Uganda", currency: "UGX", flag: "🇺🇬", rate: 4875.00, change: 0.2 },
  { country: "Tanzania", currency: "TZS", flag: "🇹🇿", rate: 3285.00, change: 0.1 },
  { country: "Somalia", currency: "SOS", flag: "🇸🇴", rate: 725.00, change: 0.3 },
]

export function ExchangeRatesTable() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredRates = exchangeRates.filter(
    (rate) =>
      rate.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rate.currency.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <section id="rates" className="py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Live Exchange Rates
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Real-time rates from 1 GBP. Updated every 60 seconds.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl">
          {/* Search */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search country or currency..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Table */}
          <div className="overflow-hidden rounded-xl border border-border">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">
                    Country
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">
                    Currency
                  </th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-foreground">
                    Rate (1 GBP)
                  </th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-foreground">
                    24h Change
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredRates.map((rate) => (
                  <tr key={rate.currency} className="hover:bg-secondary/30 transition-colors">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{rate.flag}</span>
                        <span className="font-medium text-foreground">{rate.country}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-muted-foreground">
                      {rate.currency}
                    </td>
                    <td className="px-4 py-4 text-right font-mono font-semibold text-foreground">
                      {rate.rate.toLocaleString()}
                    </td>
                    <td className="px-4 py-4 text-right">
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                          rate.change >= 0
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {rate.change >= 0 ? "+" : ""}
                        {rate.change}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            Rates are indicative and may vary at the time of transfer. Last updated: Just now
          </p>
        </div>
      </div>
    </section>
  )
}
