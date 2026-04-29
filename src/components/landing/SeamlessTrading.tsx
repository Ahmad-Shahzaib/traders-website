import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import currencyCard from "@/assets/currency-card.png";

const points = [
  "Lightning-fast order execution",
  "Tight spreads from 0.0 pips",
  "No hidden fees, ever",
];

export const SeamlessTrading = () => {
  return (
    <section className="section section-light">
      <div className="container-tight grid items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="eyebrow">Built for traders</span>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-5xl">
            Experience seamless trading
          </h2>
          <p className="mt-5 text-muted-foreground">
            From your first trade to your thousandth — ThinkTrader stays out of
            your way. A clean interface, instant fills and a trade ticket that
            opens in a single tap.
          </p>
          <ul className="mt-6 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-sm">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-primary/15 text-primary">
                  <Check className="h-3 w-3" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button variant="hero" size="lg">Open free account</Button>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-8 -z-10 rounded-full bg-primary/15 blur-3xl" />
          <img
            src={currencyCard}
            alt="USD currency exchange card with buy and sell buttons"
            loading="lazy"
            width={800}
            height={900}
            className="mx-auto w-full max-w-sm animate-float drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};
