import { Menu, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const links = ["Markets", "Platform", "Learn", "Company", "Partners", "Support"];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-lg">
      <div className="container-tight flex h-16 items-center justify-between">
        <a href="#" className="flex items-center gap-2 font-display text-lg font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground">
            <TrendingUp className="h-4 w-4" />
          </span>
          ThinkTrader
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {l}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" size="sm">Login</Button>
          <Button variant="hero" size="sm">Register</Button>
        </div>

        <button onClick={() => setOpen(!open)} aria-label="Toggle menu" className="md:hidden">
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {open && (
        <div className="border-t border-border/50 bg-background md:hidden">
          <nav className="container-tight flex flex-col gap-3 py-4">
            {links.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="text-sm text-muted-foreground">
                {l}
              </a>
            ))}
            <div className="mt-2 flex gap-2">
              <Button variant="ghost" size="sm" className="flex-1">Login</Button>
              <Button variant="hero" size="sm" className="flex-1">Register</Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
