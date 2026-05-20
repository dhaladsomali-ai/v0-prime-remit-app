"use client"

import { useState, useEffect, useMemo } from "react"
import { 
  ArrowRight, 
  RefreshCw, 
  Wallet, 
  Building2, 
  Smartphone,
  ChevronDown,
  Check
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

type Country = {
  code: string
  name: string
  currency: string
  currencySymbol: string
  flag: string
  rate: number
}

const sendingCountries: Country[] = [
  { code: "GB", name: "United Kingdom", currency: "GBP", currencySymbol: "£", flag: "🇬🇧", rate: 1 },
  { code: "US", name: "United States", currency: "USD", currencySymbol: "$", flag: "🇺🇸", rate: 0.79 },
  { code: "DE", name: "Germany", currency: "EUR", currencySymbol: "€", flag: "🇩🇪", rate: 0.86 },
  { code: "FR", name: "France", currency: "EUR", currencySymbol: "€", flag: "🇫🇷", rate: 0.86 },
  { code: "CA", name: "Canada", currency: "CAD", currencySymbol: "$", flag: "🇨🇦", rate: 0.58 },
  { code: "NO", name: "Norway", currency: "NOK", currencySymbol: "kr", flag: "🇳🇴", rate: 0.074 },
  { code: "SE", name: "Sweden", currency: "SEK", currencySymbol: "kr", flag: "🇸🇪", rate: 0.073 },
  { code: "FI", name: "Finland", currency: "EUR", currencySymbol: "€", flag: "🇫🇮", rate: 0.86 },
  { code: "NL", name: "Netherlands", currency: "EUR", currencySymbol: "€", flag: "🇳🇱", rate: 0.86 },
  { code: "DK", name: "Denmark", currency: "DKK", currencySymbol: "kr", flag: "🇩🇰", rate: 0.12 },
  { code: "BE", name: "Belgium", currency: "EUR", currencySymbol: "€", flag: "🇧🇪", rate: 0.86 },
  { code: "CH", name: "Switzerland", currency: "CHF", currencySymbol: "Fr", flag: "🇨🇭", rate: 0.89 },
  { code: "ES", name: "Spain", currency: "EUR", currencySymbol: "€", flag: "🇪🇸", rate: 0.86 },
  { code: "PT", name: "Portugal", currency: "EUR", currencySymbol: "€", flag: "🇵🇹", rate: 0.86 },
]

const receivingCountries: Country[] = [
  // Africa
  { code: "NG", name: "Nigeria", currency: "NGN", currencySymbol: "₦", flag: "🇳🇬", rate: 1950.50 },
  { code: "GH", name: "Ghana", currency: "GHS", currencySymbol: "₵", flag: "🇬🇭", rate: 15.85 },
  { code: "KE", name: "Kenya", currency: "KES", currencySymbol: "KSh", flag: "🇰🇪", rate: 169.25 },
  { code: "ZA", name: "South Africa", currency: "ZAR", currencySymbol: "R", flag: "🇿🇦", rate: 23.45 },
  { code: "ET", name: "Ethiopia", currency: "ETB", currencySymbol: "Br", flag: "🇪🇹", rate: 145.30 },
  { code: "UG", name: "Uganda", currency: "UGX", currencySymbol: "USh", flag: "🇺🇬", rate: 4875.00 },
  { code: "TZ", name: "Tanzania", currency: "TZS", currencySymbol: "TSh", flag: "🇹🇿", rate: 3285.00 },
  { code: "SN", name: "Senegal", currency: "XOF", currencySymbol: "CFA", flag: "🇸🇳", rate: 785.00 },
  { code: "SO", name: "Somalia", currency: "SOS", currencySymbol: "Sh", flag: "🇸🇴", rate: 725.00 },
  { code: "CM", name: "Cameroon", currency: "XAF", currencySymbol: "FCFA", flag: "🇨🇲", rate: 785.00 },
  { code: "RW", name: "Rwanda", currency: "RWF", currencySymbol: "FRw", flag: "🇷🇼", rate: 1365.00 },
  { code: "ZW", name: "Zimbabwe", currency: "ZWL", currencySymbol: "Z$", flag: "🇿🇼", rate: 5125.00 },
  { code: "ZM", name: "Zambia", currency: "ZMW", currencySymbol: "ZK", flag: "🇿🇲", rate: 26.85 },
  { code: "MW", name: "Malawi", currency: "MWK", currencySymbol: "MK", flag: "🇲🇼", rate: 1685.00 },
  { code: "MZ", name: "Mozambique", currency: "MZN", currencySymbol: "MT", flag: "🇲🇿", rate: 79.50 },
  { code: "CI", name: "Ivory Coast", currency: "XOF", currencySymbol: "CFA", flag: "🇨🇮", rate: 785.00 },
  { code: "ML", name: "Mali", currency: "XOF", currencySymbol: "CFA", flag: "🇲🇱", rate: 785.00 },
  { code: "BF", name: "Burkina Faso", currency: "XOF", currencySymbol: "CFA", flag: "🇧🇫", rate: 785.00 },
  { code: "NE", name: "Niger", currency: "XOF", currencySymbol: "CFA", flag: "🇳🇪", rate: 785.00 },
  { code: "GM", name: "Gambia", currency: "GMD", currencySymbol: "D", flag: "🇬🇲", rate: 85.50 },
  { code: "SL", name: "Sierra Leone", currency: "SLE", currencySymbol: "Le", flag: "🇸🇱", rate: 22500.00 },
  { code: "LR", name: "Liberia", currency: "LRD", currencySymbol: "L$", flag: "🇱🇷", rate: 192.00 },
  { code: "DJ", name: "Djibouti", currency: "DJF", currencySymbol: "Fdj", flag: "🇩🇯", rate: 225.00 },
  { code: "ER", name: "Eritrea", currency: "ERN", currencySymbol: "Nfk", flag: "🇪🇷", rate: 19.00 },
  { code: "EG", name: "Egypt", currency: "EGP", currencySymbol: "E£", flag: "🇪🇬", rate: 62.50 },
  { code: "MA", name: "Morocco", currency: "MAD", currencySymbol: "د.م.", flag: "🇲🇦", rate: 12.85 },
  // Asia
  { code: "IN", name: "India", currency: "INR", currencySymbol: "₹", flag: "🇮🇳", rate: 105.60 },
  { code: "PK", name: "Pakistan", currency: "PKR", currencySymbol: "Rs", flag: "🇵🇰", rate: 365.40 },
  { code: "BD", name: "Bangladesh", currency: "BDT", currencySymbol: "৳", flag: "🇧🇩", rate: 139.80 },
  { code: "PH", name: "Philippines", currency: "PHP", currencySymbol: "₱", flag: "🇵🇭", rate: 73.25 },
  { code: "LK", name: "Sri Lanka", currency: "LKR", currencySymbol: "Rs", flag: "🇱🇰", rate: 385.00 },
  { code: "NP", name: "Nepal", currency: "NPR", currencySymbol: "रू", flag: "🇳🇵", rate: 168.50 },
  { code: "VN", name: "Vietnam", currency: "VND", currencySymbol: "₫", flag: "🇻🇳", rate: 31250.00 },
  { code: "ID", name: "Indonesia", currency: "IDR", currencySymbol: "Rp", flag: "🇮🇩", rate: 20150.00 },
  { code: "MY", name: "Malaysia", currency: "MYR", currencySymbol: "RM", flag: "🇲🇾", rate: 5.85 },
  { code: "TH", name: "Thailand", currency: "THB", currencySymbol: "฿", flag: "🇹🇭", rate: 45.25 },
  { code: "MM", name: "Myanmar", currency: "MMK", currencySymbol: "K", flag: "🇲🇲", rate: 2650.00 },
  { code: "AF", name: "Afghanistan", currency: "AFN", currencySymbol: "؋", flag: "🇦🇫", rate: 89.50 },
]

const deliveryMethods = [
  { id: "bank", name: "Bank Transfer", icon: Building2, fee: 0 },
  { id: "mobile", name: "Mobile Money", icon: Smartphone, fee: 0.50 },
  { id: "cash", name: "Cash Pickup", icon: Wallet, fee: 1.99 },
]

export function SendMoneyCard() {
  const [sendAmount, setSendAmount] = useState<string>("100")
  const [sendCountry, setSendCountry] = useState<Country>(sendingCountries[0])
  const [receiveCountry, setReceiveCountry] = useState<Country>(receivingCountries[0])
  const [deliveryMethod, setDeliveryMethod] = useState(deliveryMethods[0])
  const [sendCountryOpen, setSendCountryOpen] = useState(false)
  const [receiveCountryOpen, setReceiveCountryOpen] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Calculate the exchange rate based on sending and receiving country
  const exchangeRate = useMemo(() => {
    const baseRateToGBP = sendCountry.rate
    const targetRate = receiveCountry.rate
    return targetRate / baseRateToGBP
  }, [sendCountry, receiveCountry])

  // Calculate received amount
  const receiveAmount = useMemo(() => {
    const amount = parseFloat(sendAmount) || 0
    return (amount * exchangeRate).toFixed(2)
  }, [sendAmount, exchangeRate])

  // Calculate total fee
  const totalFee = useMemo(() => {
    const amount = parseFloat(sendAmount) || 0
    const baseFee = amount < 100 ? 1.99 : 0
    return baseFee + deliveryMethod.fee
  }, [sendAmount, deliveryMethod])

  const handleRefreshRate = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 1000)
  }

  return (
    <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-xl">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-card-foreground">Send Money</h2>
        <button 
          onClick={handleRefreshRate}
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <RefreshCw className={`h-3 w-3 ${isRefreshing ? 'animate-spin' : ''}`} />
          Refresh rate
        </button>
      </div>

      {/* You Send */}
      <div className="space-y-2">
        <Label className="text-sm text-muted-foreground">You send</Label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              {sendCountry.currencySymbol}
            </span>
            <Input
              type="number"
              value={sendAmount}
              onChange={(e) => setSendAmount(e.target.value)}
              className="h-12 pl-8 text-lg font-medium"
              min="1"
            />
          </div>
          <Popover open={sendCountryOpen} onOpenChange={setSendCountryOpen}>
            <PopoverTrigger asChild>
              <Button variant="outline" className="h-12 w-32 justify-between px-3">
                <span className="flex items-center gap-2">
                  <span className="text-lg">{sendCountry.flag}</span>
                  <span className="text-sm font-medium">{sendCountry.currency}</span>
                </span>
                <ChevronDown className="h-4 w-4 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-56 p-1" align="end">
              {sendingCountries.map((country) => (
                <button
                  key={country.code}
                  onClick={() => {
                    setSendCountry(country)
                    setSendCountryOpen(false)
                  }}
                  className="flex w-full items-center justify-between rounded-md px-3 py-2 text-sm hover:bg-accent"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-lg">{country.flag}</span>
                    <span>{country.name}</span>
                  </span>
                  {sendCountry.code === country.code && (
                    <Check className="h-4 w-4 text-primary" />
                  )}
                </button>
              ))}
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* Exchange Rate Display */}
      <div className="my-4 flex items-center justify-center">
        <div className="flex items-center gap-3 rounded-full bg-secondary px-4 py-2">
          <span className="text-xs text-muted-foreground">
            1 {sendCountry.currency} = {exchangeRate.toFixed(2)} {receiveCountry.currency}
          </span>
          <ArrowRight className="h-4 w-4 text-primary" />
        </div>
      </div>

      {/* They Receive */}
      <div className="space-y-2">
        <Label className="text-sm text-muted-foreground">They receive</Label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              {receiveCountry.currencySymbol}
            </span>
            <Input
              type="text"
              value={parseFloat(receiveAmount).toLocaleString()}
              readOnly
              className="h-12 pl-8 text-lg font-medium bg-secondary"
            />
          </div>
          <Popover open={receiveCountryOpen} onOpenChange={setReceiveCountryOpen}>
            <PopoverTrigger asChild>
              <Button variant="outline" className="h-12 w-32 justify-between px-3">
                <span className="flex items-center gap-2">
                  <span className="text-lg">{receiveCountry.flag}</span>
                  <span className="text-sm font-medium">{receiveCountry.currency}</span>
                </span>
                <ChevronDown className="h-4 w-4 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-56 p-1 max-h-64 overflow-y-auto" align="end">
              {receivingCountries.map((country) => (
                <button
                  key={country.code}
                  onClick={() => {
                    setReceiveCountry(country)
                    setReceiveCountryOpen(false)
                  }}
                  className="flex w-full items-center justify-between rounded-md px-3 py-2 text-sm hover:bg-accent"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-lg">{country.flag}</span>
                    <span>{country.name}</span>
                  </span>
                  {receiveCountry.code === country.code && (
                    <Check className="h-4 w-4 text-primary" />
                  )}
                </button>
              ))}
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* Delivery Method */}
      <div className="mt-6 space-y-3">
        <Label className="text-sm text-muted-foreground">Delivery method</Label>
        <div className="grid grid-cols-3 gap-2">
          {deliveryMethods.map((method) => {
            const Icon = method.icon
            return (
              <button
                key={method.id}
                onClick={() => setDeliveryMethod(method)}
                className={`flex flex-col items-center gap-1 rounded-lg border p-3 transition-all ${
                  deliveryMethod.id === method.id
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="text-xs font-medium">{method.name.split(" ")[0]}</span>
                {method.fee > 0 && (
                  <span className="text-[10px] text-muted-foreground">
                    +{sendCountry.currencySymbol}{method.fee.toFixed(2)}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Fee Breakdown */}
      <div className="mt-6 space-y-2 rounded-lg bg-secondary/50 p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Transfer fee</span>
          <span className="font-medium">
            {totalFee === 0 ? (
              <span className="text-green-600">FREE</span>
            ) : (
              `${sendCountry.currencySymbol}${totalFee.toFixed(2)}`
            )}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Total to pay</span>
          <span className="font-semibold text-foreground">
            {sendCountry.currencySymbol}
            {(parseFloat(sendAmount) + totalFee).toFixed(2)}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Arrives</span>
          <span className="font-medium text-green-600">Within minutes</span>
        </div>
      </div>

      {/* CTA Button */}
      <Button className="mt-6 h-12 w-full text-base font-semibold" size="lg">
        Continue
        <ArrowRight className="ml-2 h-5 w-5" />
      </Button>

      {/* Trust Badge */}
      <p className="mt-4 text-center text-xs text-muted-foreground">
        🔒 Secured by 256-bit encryption • Licensed & regulated
      </p>
    </div>
  )
}
