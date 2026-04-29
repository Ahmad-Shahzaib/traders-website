import { Award } from "lucide-react";

const awards = [
  "Best Trading Platform 2024",
  "Most Innovative Broker",
  "Top Mobile Trading App",
  "Excellence in Execution",
];

export const Awards = () => {
  return (
    <section className="section section-light">
      <div className="container-tight">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Recognition</span>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">Award-winning excellence</h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {awards.map((a) => (
            <div key={a} className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card-gradient p-6 text-center">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-primary/15 text-primary">
                <Award className="h-6 w-6" />
              </div>
              <p className="text-sm font-medium">{a}</p>
              <p className="text-xs text-muted-foreground">Global Forex Awards</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
