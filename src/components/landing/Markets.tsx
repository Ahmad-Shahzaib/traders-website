import { TrendingUp, Coins, BarChart3, LineChart, Bitcoin, Globe2 } from "lucide-react";

const markets = [
  { icon: TrendingUp, label: "Forex", count: "60+ pairs" },
  { icon: BarChart3, label: "Indices", count: "20+ markets" },
  { icon: Coins, label: "Commodities", count: "15+ assets" },
  { icon: LineChart, label: "Stocks", count: "3,500+" },
  { icon: Bitcoin, label: "Crypto", count: "40+ coins" },
  { icon: Globe2, label: "Global", count: "24/7" },
];

export const Markets = () => {
  return (
    <section id="markets" className="section section-light">
      <div className="container-tight">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Markets</span>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
            Access the world's major markets
          </h2>
          <p className="mt-3 text-muted-foreground">
            Trade thousands of instruments across every asset class — instantly.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {markets.map(({ icon: Icon, label, count }) => (
            <div
              key={label}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-card-gradient p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="h-5 w-5" />
              </div>
              <div className="text-center">
                <div className="text-sm font-semibold">{label}</div>
                <div className="text-xs text-muted-foreground">{count}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
