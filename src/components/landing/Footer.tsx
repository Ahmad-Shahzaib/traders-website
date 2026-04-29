import { TrendingUp } from "lucide-react";

const cols = [
  { title: "Markets", links: ["Forex", "Indices", "Stocks", "Commodities", "Crypto"] },
  { title: "Platform", links: ["Web platform", "Mobile apps", "TradingView", "Traders' Gym", "API"] },
  { title: "Company", links: ["About", "Careers", "Press", "Partners", "Contact"] },
  { title: "Support", links: ["Help center", "Funding", "Account types", "Education", "Status"] },
];

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-tight py-16">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2 font-display text-lg font-bold">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground">
                <TrendingUp className="h-4 w-4" />
              </span>
              ThinkTrader
            </a>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              A modern trading platform for serious traders. Regulated in 5 jurisdictions.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-semibold">{c.title}</h4>
              <ul className="mt-4 space-y-2">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} ThinkTrader. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Risk disclosure</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
