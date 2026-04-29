import { Bell, Eye, Radar } from "lucide-react";
import watchlist from "@/assets/watchlist.png";
import mobile from "@/assets/mobile-mockup.png";

const items = [
  { icon: Bell, title: "Price alerts", desc: "Cloud-based notifications across web, mobile and email." },
  { icon: Eye, title: "Custom watchlist", desc: "Track your favourite instruments with sparklines and live data." },
  { icon: Radar, title: "TrendRisk Scanner", desc: "Discover opportunities with our proprietary risk scanner." },
];

export const MarketAnywhere = () => {
  return (
    <section className="section section-light">
      <div className="container-tight">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">On the go</span>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
            Stay tuned with the market wherever you go
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-1">
            {items.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl border border-border bg-card-gradient p-5 transition-colors hover:border-primary/30">
                <div className="mb-3 grid h-9 w-9 place-items-center rounded-lg bg-primary/15 text-primary">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-border bg-card-gradient p-4 lg:col-span-2">
            <img src={watchlist} alt="Trading watchlist with sparkline charts" loading="lazy" width={1200} height={800} className="w-full rounded-xl" />
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card-gradient p-8 text-center">
            <img src={mobile} alt="ThinkTrader mobile app" loading="lazy" width={1200} height={800} className="mx-auto w-full max-w-md" />
            <h3 className="mt-6 font-display text-xl font-semibold">Native mobile apps</h3>
            <p className="mt-2 text-sm text-muted-foreground">Trade anywhere, anytime — iOS & Android.</p>
          </div>
          <div className="grid gap-4">
            <Stat label="Active traders" value="2.5M+" />
            <Stat label="Average execution" value="< 50 ms" />
            <Stat label="Markets" value="3,500+" />
            <Stat label="Years of trust" value="15+" />
          </div>
        </div>
      </div>
    </section>
  );
};

const Stat = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-baseline justify-between rounded-2xl border border-border bg-card-gradient px-6 py-5">
    <span className="text-sm text-muted-foreground">{label}</span>
    <span className="font-display text-2xl font-bold text-gradient">{value}</span>
  </div>
);
