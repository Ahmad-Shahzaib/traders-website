import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import chart from "@/assets/tradingview-chart.png";
import gym from "@/assets/traders-gym.png";

export const Charts = () => {
  return (
    <section className="section bg-surface">
      <div className="container-tight space-y-24">
        {/* TradingView */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Charting</span>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-5xl">
              TradingView Charts
            </h2>
            <p className="mt-5 text-muted-foreground">
              Industry-leading charts with 100+ indicators, drawing tools and
              custom timeframes — built right into the trading platform you
              already love.
            </p>
            <Button variant="outlineLight" className="mt-7">
              Discover charting <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
          <div className="relative rounded-2xl border border-border bg-background/50 p-2 shadow-card">
            <img src={chart} alt="TradingView candlestick chart" loading="lazy" width={1400} height={900} className="w-full rounded-xl" />
          </div>
        </div>

        {/* Traders Gym */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1 relative rounded-2xl border border-border bg-background/50 p-2 shadow-card">
            <img src={gym} alt="Traders Gym replay simulator" loading="lazy" width={1200} height={800} className="w-full rounded-xl" />
          </div>
          <div className="order-1 lg:order-2">
            <span className="eyebrow">Practice</span>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-5xl">
              Traders' Gym
            </h2>
            <p className="mt-5 text-muted-foreground">
              Sharpen your edge by replaying historical markets at any speed.
              Test strategies, learn from past trades, and build confidence —
              risk-free.
            </p>
            <Button variant="outlineLight" className="mt-7">
              Try Traders' Gym <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
