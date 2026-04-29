import { Star } from "lucide-react";

const reviews = [
  {
    title: "Top-tier service & 5-star execution",
    body: "Switched from another broker last year and never looked back. The platform feels modern and orders fill instantly.",
    name: "Marcus L.",
  },
  {
    title: "The platform every trader deserves",
    body: "Charting is genuinely best-in-class, and the mobile app keeps me in sync wherever I go.",
    name: "Priya S.",
  },
  {
    title: "ThinkTrader sets the standard",
    body: "Tight spreads, lightning execution and support that actually answers. Couldn't ask for more.",
    name: "Daniel R.",
  },
];

export const Testimonials = () => {
  return (
    <section className="section section-light">
      <div className="container-tight">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Reviews</span>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">What our traders say</h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <article key={r.name} className="rounded-2xl border border-border bg-card-gradient p-6">
              <div className="flex gap-0.5 text-primary">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{r.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{r.body}</p>
              <p className="mt-5 text-xs text-muted-foreground">— {r.name}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
