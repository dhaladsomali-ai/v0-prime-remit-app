import { Header } from "@/components/header"
import { SendMoneyCard } from "@/components/send-money-card"
import { Features } from "@/components/features"
import { ExchangeRatesTable } from "@/components/exchange-rates"
import { HowItWorks } from "@/components/how-it-works"
import { Security } from "@/components/security"
import { Testimonials } from "@/components/testimonials"
import { FAQ } from "@/components/faq"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"
import { Shield, Zap, Globe } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 lg:py-24">
        {/* Background Pattern */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(79,70,229,0.1),transparent)]" />
        </div>

        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              {/* Trust Badge */}
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                <Shield className="h-4 w-4" />
                FCA Regulated & Secure
              </div>

              <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                <span className="text-balance">Send Money Home,</span>
                <br />
                <span className="text-primary">Fast & Secure</span>
              </h1>

              <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0">
                Transfer money to Africa and Asia from UK, Europe, and America with the best exchange rates. 
                Zero hidden fees. Money arrives in minutes.
              </p>

              {/* Key Benefits */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-6 lg:justify-start">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <Zap className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium text-foreground">Instant Transfers</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                    <Shield className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium text-foreground">Bank-Level Security</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                    <Globe className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium text-foreground">50+ Countries</span>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-8 lg:justify-start">
                <div className="text-center">
                  <p className="text-2xl font-bold text-foreground">500K+</p>
                  <p className="text-sm text-muted-foreground">Happy Customers</p>
                </div>
                <div className="h-10 w-px bg-border" />
                <div className="text-center">
                  <p className="text-2xl font-bold text-foreground">£2B+</p>
                  <p className="text-sm text-muted-foreground">Sent Globally</p>
                </div>
                <div className="h-10 w-px bg-border" />
                <div className="text-center">
                  <p className="text-2xl font-bold text-foreground">4.9★</p>
                  <p className="text-sm text-muted-foreground">App Rating</p>
                </div>
              </div>
            </div>

            {/* Right Content - Send Money Card */}
            <div className="flex justify-center lg:justify-end">
              <SendMoneyCard />
            </div>
          </div>
        </div>
      </section>

      {/* Supported Countries Strip */}
      <section className="border-y border-border bg-secondary/30 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
            <p className="text-sm font-medium text-muted-foreground">
              Send to 50+ countries including:
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {[
                { flag: "🇳🇬", name: "Nigeria" },
                { flag: "🇬🇭", name: "Ghana" },
                { flag: "🇰🇪", name: "Kenya" },
                { flag: "🇮🇳", name: "India" },
                { flag: "🇵🇰", name: "Pakistan" },
                { flag: "🇵🇭", name: "Philippines" },
                { flag: "🇧🇩", name: "Bangladesh" },
                { flag: "🇸🇴", name: "Somalia" },
              ].map((country) => (
                <div
                  key={country.name}
                  className="flex items-center gap-1.5 rounded-full bg-card px-3 py-1.5 border border-border"
                >
                  <span className="text-lg">{country.flag}</span>
                  <span className="text-xs font-medium text-foreground">{country.name}</span>
                </div>
              ))}
              <span className="text-sm text-muted-foreground">+42 more</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <Features />

      {/* Exchange Rates */}
      <ExchangeRatesTable />

      {/* How It Works */}
      <HowItWorks />

      {/* Security Section */}
      <Security />

      {/* Testimonials */}
      <Testimonials />

      {/* FAQ */}
      <FAQ />

      {/* CTA */}
      <CTA />

      {/* Footer */}
      <Footer />
    </div>
  )
}
