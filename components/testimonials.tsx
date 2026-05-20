import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Amara Johnson",
    location: "London, UK",
    country: "🇳🇬 Nigeria",
    rating: 5,
    text: "Prime Remit has been a lifesaver! I send money to my family in Lagos every month, and it arrives within minutes. The rates are unbeatable.",
    avatar: "AJ",
  },
  {
    name: "Kwame Asante",
    location: "Manchester, UK",
    country: "🇬🇭 Ghana",
    rating: 5,
    text: "Finally, a service that understands our needs. No hidden fees, great exchange rates, and my mother can pick up cash instantly.",
    avatar: "KA",
  },
  {
    name: "Priya Sharma",
    location: "New York, USA",
    country: "🇮🇳 India",
    rating: 5,
    text: "I&apos;ve tried many services, but Prime Remit offers the best rates for USD to INR. The app is so easy to use!",
    avatar: "PS",
  },
  {
    name: "Mohamed Ali",
    location: "Berlin, Germany",
    country: "🇸🇴 Somalia",
    rating: 5,
    text: "Reliable and fast. I can track my transfers in real-time and my family always receives the money safely. Highly recommended!",
    avatar: "MA",
  },
]

export function Testimonials() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Trusted by Thousands
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Join over 500,000 happy customers who send money with Prime Remit
          </p>
          
          {/* Rating Summary */}
          <div className="mt-6 flex items-center justify-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="font-semibold text-foreground">4.9/5</span>
            <span className="text-muted-foreground">from 50,000+ reviews</span>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-lg"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-card-foreground">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>
              
              <div className="mt-3 flex items-center gap-2">
                <div className="flex">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">Sends to {testimonial.country}</span>
              </div>

              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                &ldquo;{testimonial.text}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
