import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroPlatform from "@/assets/hero-platform.png";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-hero pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="absolute left-1/2 top-0 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px] pointer-events-none" />

      <div className="container-tight relative">
        <div className="mx-auto max-w-3xl text-center animate-fade-up">
          <span className="eyebrow">Pro-grade trading platform</span>
          <h1 className="mt-5 font-display text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
            Trade smarter with{" "}
            <span className="text-gradient">ThinkTrader</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-muted-foreground md:text-lg">
            Access global markets, advanced TradingView charts and a powerful
            simulator — all from one beautifully crafted platform.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button variant="hero" size="xl">
              Start trading free
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
            <Button variant="ghostLight" size="xl">
              Launch demo
            </Button>
          </div>

          <p className="mt-5 text-xs text-muted-foreground">
            No credit card required · Available on web, iOS & Android
          </p>
        </div>

        <div className="relative mx-auto mt-16 max-w-5xl animate-fade-up" style={{ animationDelay: "150ms" }}>
          <div className="absolute -inset-6 -z-10 rounded-3xl bg-primary/10 blur-3xl" />
          <img
            src={heroPlatform}
            alt="ThinkTrader trading dashboard with live candlestick chart and market watchlist"
            width={1600}
            height={1024}
            className="w-full drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};
