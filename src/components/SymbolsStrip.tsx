import { Flame, Shield, Sparkles, Waves } from "lucide-react";

const symbols = [
  { icon: Shield, label: "Power" },
  { icon: Flame, label: "Energy" },
  { icon: Waves, label: "Flow" },
  { icon: Sparkles, label: "Identity" },
];

const SymbolsStrip = () => {
  return (
    <section className="py-16 border-y border-border bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap items-center justify-center gap-12 lg:gap-20">
          {symbols.map((symbol) => (
            <div
              key={symbol.label}
              className="flex flex-col items-center gap-3 group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-full border-2 border-border group-hover:border-accent flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                <symbol.icon className="w-6 h-6 text-muted-foreground group-hover:text-accent transition-colors" />
              </div>
              <span className="text-sm font-medium group-hover:text-accent transition-colors">
                {symbol.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SymbolsStrip;
