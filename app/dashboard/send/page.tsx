"use client"

import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { 
  ArrowRight, 
  RefreshCw, 
  Wallet, 
  Building2, 
  Smartphone,
  ChevronDown,
  Check,
  Loader2,
  ArrowLeft
} from "lucide-react"
import Link from "next/link"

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
  { code: "NG", name: "Nigeria", currency: "NGN", currencySymbol: "₦", flag: "🇳🇬", rate: 1950.50 },
  { code: "GH", name: "Ghana", currency: "GHS", currencySymbol: "₵", flag: "🇬🇭", rate: 15.85 },
  { code: "KE", name: "Kenya", currency: "KES", currencySymbol: "KSh", flag: "🇰🇪", rate: 169.25 },
  { code: "ZA", name: "South Africa", currency: "ZAR", currencySymbol: "R", flag: "🇿🇦", rate: 23.45 },
  { code: "IN", name: "India", currency: "INR", currencySymbol: "₹", flag: "🇮🇳", rate: 105.60 },
  { code: "PK", name: "Pakistan", currency: "PKR", currencySymbol: "Rs", flag: "🇵🇰", rate: 365.40 },
  { code: "BD", name: "Bangladesh", currency: "BDT", currencySymbol: "৳", flag: "🇧🇩", rate: 139.80 },
  { code: "PH", name: "Philippines", currency: "PHP", currencySymbol: "₱", flag: "🇵🇭", rate: 73.25 },
  { code: "SO", name: "Somalia", currency: "SOS", currencySymbol: "Sh", flag: "🇸🇴", rate: 725.00 },
  { code: "ET", name: "Ethiopia", currency: "ETB", currencySymbol: "Br", flag: "🇪🇹", rate: 145.30 },
  { code: "UG", name: "Uganda", currency: "UGX", currencySymbol: "USh", flag: "🇺🇬", rate: 4875.00 },
  { code: "TZ", name: "Tanzania", currency: "TZS", currencySymbol: "TSh", flag: "🇹🇿", rate: 3285.00 },
]

const deliveryMethods = [
  { id: "bank", name: "Bank Transfer", icon: Building2, fee: 0 },
  { id: "mobile", name: "Mobile Money", icon: Smartphone, fee: 0.50 },
  { id: "cash", name: "Cash Pickup", icon: Wallet, fee: 1.99 },
]

export default function SendMoneyPage() {
  const [sendAmount, setSendAmount] = useState<string>("100")
  const [sendCountry, setSendCountry] = useState<Country>(sendingCountries[0])
  const [receiveCountry, setReceiveCountry] = useState<Country>(receivingCountries[0])
  const [deliveryMethod, setDeliveryMethod] = useState(deliveryMethods[0])
  const [recipientName, setRecipientName] = useState("")
  const [recipientPhone, setRecipientPhone] = useState("")
  const [recipientAccount, setRecipientAccount] = useState("")
  const [sendCountryOpen, setSendCountryOpen] = useState(false)
  const [receiveCountryOpen, setReceiveCountryOpen] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)
  const router = useRouter()

  const exchangeRate = useMemo(() => {
    const baseRateToGBP = sendCountry.rate
    const targetRate = receiveCountry.rate
    return targetRate / baseRateToGBP
  }, [sendCountry, receiveCountry])

  const receiveAmount = useMemo(() => {
    const amount = parseFloat(sendAmount) || 0
    return (amount * exchangeRate).toFixed(2)
  }, [sendAmount, exchangeRate])

  const totalFee = useMemo(() => {
    const amount = parseFloat(sendAmount) || 0
    const baseFee = amount < 100 ? 1.99 : 0
    return baseFee + deliveryMethod.fee
  }, [sendAmount, deliveryMethod])

  const handleRefreshRate = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 1000)
  }

  const handleSubmit = async () => {
    setLoading(true)
    
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      router.push("/auth/login")
      return
    }

    // Create recipient first
    const { data: recipient } = await supabase
      .from("recipients")
      .insert({
        user_id: user.id,
        full_name: recipientName,
        country: receiveCountry.code,
        phone: recipientPhone,
        account_number: recipientAccount,
        delivery_method: deliveryMethod.id,
      })
      .select()
      .single()

    // Create transaction
    const reference = `PR${Date.now()}${Math.random().toString(36).substring(7).toUpperCase()}`
    
    await supabase
      .from("transactions")
      .insert({
        user_id: user.id,
        recipient_id: recipient?.id,
        send_amount: parseFloat(sendAmount),
        send_currency: sendCountry.currency,
        receive_amount: parseFloat(receiveAmount),
        receive_currency: receiveCountry.currency,
        exchange_rate: exchangeRate,
        fee: totalFee,
        delivery_method: deliveryMethod.id,
        status: "pending",
        reference,
      })

    setLoading(false)
    router.push("/dashboard/transactions")
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6">
        <Link 
          href="/dashboard" 
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to dashboard
        </Link>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 shadow-lg">
        {/* Progress Steps */}
        <div className="mb-8 flex items-center justify-center gap-4">
          {[1, 2].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
                step >= s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}>
                {s}
              </div>
              <span className={`text-sm ${step >= s ? "text-foreground" : "text-muted-foreground"}`}>
                {s === 1 ? "Amount" : "Recipient"}
              </span>
              {s < 2 && <div className="h-px w-8 bg-border" />}
            </div>
          ))}
        </div>

        {step === 1 && (
          <>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">Send Money</h2>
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
                  <PopoverContent className="w-56 max-h-64 overflow-y-auto p-1" align="end">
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

            {/* Exchange Rate */}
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
            </div>

            <Button 
              className="mt-6 h-12 w-full" 
              onClick={() => setStep(2)}
              disabled={!sendAmount || parseFloat(sendAmount) <= 0}
            >
              Continue
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </>
        )}

        {step === 2 && (
          <>
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-foreground">Recipient Details</h2>
              <p className="text-sm text-muted-foreground">Who are you sending to?</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="recipientName">Full name</Label>
                <Input
                  id="recipientName"
                  placeholder="Enter recipient's full name"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="recipientPhone">Phone number</Label>
                <Input
                  id="recipientPhone"
                  placeholder="Enter phone number"
                  value={recipientPhone}
                  onChange={(e) => setRecipientPhone(e.target.value)}
                  className="h-12"
                />
              </div>

              {deliveryMethod.id === "bank" && (
                <div className="space-y-2">
                  <Label htmlFor="recipientAccount">Bank account number</Label>
                  <Input
                    id="recipientAccount"
                    placeholder="Enter account number"
                    value={recipientAccount}
                    onChange={(e) => setRecipientAccount(e.target.value)}
                    className="h-12"
                  />
                </div>
              )}

              {deliveryMethod.id === "mobile" && (
                <div className="space-y-2">
                  <Label htmlFor="recipientAccount">Mobile money number</Label>
                  <Input
                    id="recipientAccount"
                    placeholder="Enter mobile money number"
                    value={recipientAccount}
                    onChange={(e) => setRecipientAccount(e.target.value)}
                    className="h-12"
                  />
                </div>
              )}
            </div>

            {/* Summary */}
            <div className="mt-6 rounded-lg bg-secondary/50 p-4">
              <h3 className="font-medium text-foreground mb-3">Transfer Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">You send</span>
                  <span className="font-medium">{sendCountry.currencySymbol}{sendAmount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">They receive</span>
                  <span className="font-medium">{receiveCountry.currencySymbol}{parseFloat(receiveAmount).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Fee</span>
                  <span className="font-medium">{totalFee === 0 ? "FREE" : `${sendCountry.currencySymbol}${totalFee.toFixed(2)}`}</span>
                </div>
                <div className="border-t border-border pt-2 flex justify-between">
                  <span className="text-muted-foreground">Total</span>
                  <span className="font-semibold">{sendCountry.currencySymbol}{(parseFloat(sendAmount) + totalFee).toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <Button variant="outline" className="h-12 flex-1" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button 
                className="h-12 flex-1" 
                onClick={handleSubmit}
                disabled={loading || !recipientName}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Confirm & Send"
                )}
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
