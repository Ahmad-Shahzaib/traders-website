import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const CTA = () => {
  return (
    <section className="section">
      <div className="container-tight">
        <div className="relative overflow-hidden rounded-3xl bg-cta border border-border px-6 py-16 text-center md:px-12 md:py-20">
          <div className="absolute inset-0 grid-bg opacity-50" />
          <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/30 blur-[100px]" />
          <div className="relative">
            <h2 className="font-display text-3xl font-bold md:text-5xl">
              Ready to get started with <span className="text-gradient">ThinkTrader</span>?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
              Open your account in minutes and join over 2.5 million traders worldwide.
            </p>
            <Button variant="hero" size="xl" className="mt-8">
              Create account <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
