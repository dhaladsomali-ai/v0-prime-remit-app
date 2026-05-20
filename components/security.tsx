import { Shield, Lock, FileCheck, AlertTriangle, Eye, Fingerprint } from "lucide-react"

const securityFeatures = [
  {
    icon: Lock,
    title: "256-bit Encryption",
    description: "All data is encrypted using bank-grade AES-256 encryption, the same standard used by major financial institutions.",
  },
  {
    icon: Fingerprint,
    title: "Biometric Authentication",
    description: "Secure your account with Face ID, Touch ID, or fingerprint recognition for an extra layer of protection.",
  },
  {
    icon: AlertTriangle,
    title: "Fraud Detection",
    description: "Advanced AI monitors all transactions 24/7 to detect and prevent suspicious activity in real-time.",
  },
  {
    icon: FileCheck,
    title: "Licensed & Regulated",
    description: "We are authorized and regulated by the FCA (Financial Conduct Authority) in the UK.",
  },
  {
    icon: Eye,
    title: "Transaction Monitoring",
    description: "Every transfer is monitored and verified to ensure your money reaches the right recipient safely.",
  },
  {
    icon: Shield,
    title: "Secure Infrastructure",
    description: "Our systems are hosted on enterprise-grade cloud infrastructure with 99.99% uptime guarantee.",
  },
]

export function Security() {
  return (
    <section id="security" className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Shield className="h-4 w-4" />
              Security First
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Your money is protected at every step
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              We use the most advanced security technology to keep your money and personal information safe. 
              Your trust is our top priority.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-lg bg-secondary p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <FileCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">FCA Regulated</p>
                  <p className="text-xs text-muted-foreground">Ref: 123456</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg bg-secondary p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <Lock className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">PCI DSS Compliant</p>
                  <p className="text-xs text-muted-foreground">Level 1 Certified</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Security Features Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {securityFeatures.slice(0, 4).map((feature) => {
              const Icon = feature.icon
              return (
                <div
                  key={feature.title}
                  className="rounded-xl border border-border bg-card p-5 transition-all hover:shadow-md"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 font-semibold text-card-foreground">{feature.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
