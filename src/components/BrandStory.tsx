import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const BrandStory = () => {
  const navigate = useNavigate();

  return (
    <section id="story" className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
          {/* Left: Content */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/20">
              <span className="text-sm font-medium text-accent">Our Story</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif">
              Where Ancient Meets Modern
            </h2>

            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                Ritual Wears was born from a vision to bridge the gap between ancient symbolism and contemporary streetwear culture.
              </p>
              <p>
                Each piece in our collection tells a story, featuring powerful symbols from mythology reimagined for the modern world.
              </p>
              <p>
                We believe in creating more than just clothing—we create wearable art that resonates with the bold and the conscious.
              </p>
            </div>

            <Button
              size="lg"
              onClick={() => navigate("/shop")}
              className="group mt-4"
            >
              Explore Collection
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Right: Brand Values */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-lg p-6 hover:border-accent/50 transition-colors">
              <div className="text-4xl font-serif text-accent mb-2">100%</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">
                Premium Quality
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 hover:border-accent/50 transition-colors">
              <div className="text-4xl font-serif text-accent mb-2">7 Days</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">
                Easy Returns
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 hover:border-accent/50 transition-colors">
              <div className="text-4xl font-serif text-accent mb-2">Fast</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">
                Shipping
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 hover:border-accent/50 transition-colors">
              <div className="text-4xl font-serif text-accent mb-2">24/7</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">
                Support
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
