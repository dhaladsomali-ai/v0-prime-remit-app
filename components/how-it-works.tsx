import { Smartphone, CreditCard, Send, CheckCircle2 } from "lucide-react"

const steps = [
  {
    step: 1,
    icon: Smartphone,
    title: "Create Account",
    description: "Sign up in minutes with just your email and phone number. Verify your identity securely.",
  },
  {
    step: 2,
    icon: CreditCard,
    title: "Add Payment",
    description: "Link your debit card, credit card, or bank account. Apple Pay and Google Pay supported.",
  },
  {
    step: 3,
    icon: Send,
    title: "Send Money",
    description: "Enter the amount and recipient details. Choose bank transfer, mobile money, or cash pickup.",
  },
  {
    step: 4,
    icon: CheckCircle2,
    title: "Money Arrives",
    description: "Your recipient gets their money within minutes. Track the transfer in real-time.",
  },
]

export function HowItWorks() {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-4 text-lg opacity-90">
            Send money in 4 simple steps. It only takes a few minutes.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={step.step} className="relative">
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-1/2 top-12 hidden h-0.5 w-full bg-primary-foreground/20 lg:block" />
                )}
                
                <div className="relative flex flex-col items-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-foreground text-primary">
                    <Icon className="h-7 w-7" />
                  </div>
                  <div className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-accent text-accent-foreground text-sm font-bold">
                    {step.step}
                  </div>
                  <h3 className="mt-6 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm opacity-80 leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
