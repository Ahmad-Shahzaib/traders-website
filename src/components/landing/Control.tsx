import { Shield, Zap, Bell, Layers } from "lucide-react";
import chatCard from "@/assets/chat-card.png";

const features = [
  {
    icon: Layers,
    title: "Trading orders",
    desc: "Limit, stop, OCO and trailing stops — every order type pros expect.",
  },
  {
    icon: Shield,
    title: "Multi-account display",
    desc: "Switch between live and demo accounts with one click.",
  },
  {
    icon: Bell,
    title: "Cloud-based alerts",
    desc: "Get notified the moment your price levels are reached.",
  },
  {
    icon: Zap,
    title: "Instant execution",
    desc: "Sub-50ms fills powered by Tier-1 liquidity providers.",
  },
];

export const Control = () => {
  return (
    <section id="platform" className="section">
      <div className="container-tight">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Platform</span>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
            A platform that gives you complete control
          </h2>
          <p className="mt-3 text-muted-foreground">
            Every tool you need, exactly where you'd expect it.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {features.slice(0, 2).map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
          <div className="rounded-2xl border border-border bg-card-gradient p-6 md:col-span-1">
            <img src={chatCard} alt="Live chat support" loading="lazy" width={800} height={600} className="w-full rounded-xl" />
          </div>
          {features.slice(2).map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
};

const FeatureCard = ({ icon: Icon, title, desc }: { icon: any; title: string; desc: string }) => (
  <div className="rounded-2xl border border-border bg-card-gradient p-6 transition-all hover:border-primary/30">
    <div className="mb-4 grid h-10 w-10 place-items-center rounded-lg bg-primary/15 text-primary">
      <Icon className="h-5 w-5" />
    </div>
    <h3 className="font-display text-lg font-semibold">{title}</h3>
    <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
  </div>
);
