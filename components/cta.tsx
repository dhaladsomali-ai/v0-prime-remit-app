import { Button } from "@/components/ui/button"
import { ArrowRight, Download, Star } from "lucide-react"

export function CTA() {
  return (
    <section className="py-20 bg-primary">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            Start Sending Money Today
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/90">
            Join over 500,000 customers who trust Prime Remit for their international transfers. 
            Download our app and send your first transfer in minutes.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button 
              size="lg" 
              variant="secondary" 
              className="h-14 px-8 text-base font-semibold"
            >
              <Download className="mr-2 h-5 w-5" />
              Download App
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="h-14 px-8 text-base font-semibold border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
            >
              Send Money Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* App Store Badges */}
          <div className="mt-8 flex items-center justify-center gap-6">
            <div className="flex items-center gap-2 text-primary-foreground/80">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="text-sm">4.9 on App Store</span>
            </div>
            <div className="h-4 w-px bg-primary-foreground/30" />
            <div className="flex items-center gap-2 text-primary-foreground/80">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="text-sm">4.8 on Google Play</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
