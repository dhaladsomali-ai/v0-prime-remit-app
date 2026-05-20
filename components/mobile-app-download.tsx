import { Apple, Smartphone } from "lucide-react"
import { Button } from "@/components/ui/button"

export function MobileAppDownload() {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-br from-primary/5 via-background to-primary/10">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Send money on the go
            </h2>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">
              Download the Prime Remit app and send money to your loved ones anytime, anywhere. 
              Fast, secure, and easy to use.
            </p>
            
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              {/* App Store Button */}
              <Button 
                variant="outline" 
                size="lg" 
                className="h-14 gap-3 rounded-xl border-2 px-6 hover:bg-foreground hover:text-background transition-all"
              >
                <Apple className="h-7 w-7" />
                <div className="text-left">
                  <div className="text-[10px] font-normal opacity-80">Download on the</div>
                  <div className="text-sm font-semibold">App Store</div>
                </div>
              </Button>
              
              {/* Google Play Button */}
              <Button 
                variant="outline" 
                size="lg" 
                className="h-14 gap-3 rounded-xl border-2 px-6 hover:bg-foreground hover:text-background transition-all"
              >
                <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
                </svg>
                <div className="text-left">
                  <div className="text-[10px] font-normal opacity-80">GET IT ON</div>
                  <div className="text-sm font-semibold">Google Play</div>
                </div>
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-10 flex flex-wrap justify-center gap-8 lg:justify-start">
              <div>
                <p className="text-3xl font-bold text-primary">4.8</p>
                <p className="text-sm text-muted-foreground">App Store Rating</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">500K+</p>
                <p className="text-sm text-muted-foreground">Downloads</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">50+</p>
                <p className="text-sm text-muted-foreground">Countries</p>
              </div>
            </div>
          </div>

          {/* Phone Mockup */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Phone Frame */}
              <div className="relative mx-auto w-64 rounded-[3rem] border-[14px] border-foreground/90 bg-foreground/90 p-2 shadow-2xl">
                {/* Screen */}
                <div className="aspect-[9/19] overflow-hidden rounded-[2rem] bg-gradient-to-b from-primary to-primary/80">
                  {/* App UI Preview */}
                  <div className="flex h-full flex-col p-4">
                    {/* Status Bar */}
                    <div className="flex items-center justify-between text-[10px] text-primary-foreground/80">
                      <span>9:41</span>
                      <div className="flex gap-1">
                        <div className="h-2 w-4 rounded-sm bg-primary-foreground/80" />
                        <div className="h-2 w-2 rounded-full bg-primary-foreground/80" />
                      </div>
                    </div>
                    
                    {/* App Header */}
                    <div className="mt-6 text-center">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                        <span className="text-lg font-bold text-white">PR</span>
                      </div>
                      <h3 className="mt-3 text-lg font-bold text-white">Prime Remit</h3>
                    </div>

                    {/* Quick Send Card */}
                    <div className="mt-6 rounded-2xl bg-white/10 p-4">
                      <p className="text-xs text-white/70">You send</p>
                      <p className="mt-1 text-2xl font-bold text-white">£250.00</p>
                      <div className="mt-3 h-px bg-white/20" />
                      <p className="mt-3 text-xs text-white/70">They receive</p>
                      <p className="mt-1 text-2xl font-bold text-white">₦487,625</p>
                    </div>

                    {/* Send Button */}
                    <div className="mt-auto">
                      <div className="rounded-full bg-white py-3 text-center">
                        <span className="text-sm font-semibold text-primary">Send Money</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Notch */}
                <div className="absolute left-1/2 top-0 h-6 w-24 -translate-x-1/2 rounded-b-2xl bg-foreground/90" />
              </div>

              {/* Decorative Elements */}
              <div className="absolute -left-8 -top-8 h-24 w-24 rounded-full bg-primary/20 blur-2xl" />
              <div className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-primary/30 blur-3xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
