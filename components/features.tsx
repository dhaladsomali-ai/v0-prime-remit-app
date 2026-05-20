import { Shield, Zap, Users, Globe, Clock, TrendingUp } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Money arrives within minutes to most destinations. No more waiting days for transfers.",
  },
  {
    icon: Shield,
    title: "Bank-Level Security",
    description: "256-bit encryption, biometric authentication, and fraud detection keep your money safe.",
  },
  {
    icon: TrendingUp,
    title: "Best Exchange Rates",
    description: "We offer competitive mid-market rates with no hidden fees or markups.",
  },
  {
    icon: Globe,
    title: "50+ Countries",
    description: "Send money to over 50 countries across Africa and Asia with ease.",
  },
  {
    icon: Users,
    title: "24/7 Support",
    description: "Our dedicated support team is available around the clock to help you.",
  },
  {
    icon: Clock,
    title: "Track Transfers",
    description: "Real-time notifications and tracking for complete peace of mind.",
  },
]

export function Features() {
  return (
    <section id="how-it-works" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Why Choose Prime Remit?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We make sending money home simple, secure, and affordable.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="group relative rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-card-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
