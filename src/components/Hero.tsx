import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-black via-zinc-900 to-black">
      {/* Animated floating elements - Hidden on mobile for performance */}
      <div className="absolute inset-0">
        {/* Floating product images - Only visible on desktop */}
        <div className="absolute top-20 left-4 lg:left-10 w-32 sm:w-40 lg:w-48 xl:w-64 h-40 sm:h-52 lg:h-64 xl:h-80 animate-float opacity-20 lg:opacity-40">
          <img
            src="/ritual_trishul_tee.png"
            alt="Ritual Wears Trishul Tee"
            className="w-full h-full object-cover rounded-lg shadow-2xl transform hover:scale-110 transition-transform duration-300"
            loading="lazy"
          />
        </div>

        <div className="absolute top-32 right-4 lg:right-20 w-28 sm:w-32 lg:w-40 xl:w-56 h-36 sm:h-44 lg:h-56 xl:h-72 animate-float-delayed opacity-20 lg:opacity-40">
          <img
            src="/ritual_serpent_hoodie.png"
            alt="Ritual Wears Serpent Hoodie"
            className="w-full h-full object-cover rounded-lg shadow-2xl transform hover:scale-110 transition-transform duration-300"
            loading="lazy"
          />
        </div>

        <div className="absolute bottom-32 left-4 lg:left-1/4 w-24 sm:w-32 lg:w-36 xl:w-48 h-32 sm:h-40 lg:h-48 xl:h-64 animate-float-slow opacity-20 lg:opacity-40">
          <img
            src="/ritual_fire_tee.png"
            alt="Ritual Wears Fire Tee"
            className="w-full h-full object-cover rounded-lg shadow-2xl transform hover:scale-110 transition-transform duration-300"
            loading="lazy"
          />
        </div>

        <div className="absolute bottom-20 right-6 lg:right-1/3 w-28 sm:w-36 lg:w-40 xl:w-52 h-36 sm:h-48 lg:h-56 xl:h-68 animate-float-delayed opacity-20 lg:opacity-40">
          <img
            src="/ritual_om_hoodie.png"
            alt="Ritual Wears Om Hoodie"
            className="w-full h-full object-cover rounded-lg shadow-2xl transform hover:scale-110 transition-transform duration-300"
            loading="lazy"
          />
        </div>

        {/* Glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 md:w-96 md:h-96 bg-crimson/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70 md:bg-black/60 backdrop-blur-sm" />
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6 md:space-y-8">
          {/* Stats - Mobile Optimized */}
          <div className="grid grid-cols-3 gap-3 sm:gap-6 md:gap-8 pt-2 sm:pt-4 w-full max-w-md mx-auto">
            <div className="text-center">
              <div className="text-base sm:text-xl md:text-2xl lg:text-3xl font-bold text-accent mb-0.5 sm:mb-1">Limited</div>
              <div className="text-[9px] sm:text-xs md:text-sm text-white/60 uppercase tracking-wider">Edition</div>
            </div>
            <div className="text-center border-l border-r border-white/10 px-1 sm:px-2">
              <div className="text-base sm:text-xl md:text-2xl lg:text-3xl font-bold text-accent mb-0.5 sm:mb-1">Premium</div>
              <div className="text-[9px] sm:text-xs md:text-sm text-white/60 uppercase tracking-wider">Quality</div>
            </div>
            <div className="text-center">
              <div className="text-base sm:text-xl md:text-2xl lg:text-3xl font-bold text-accent mb-0.5 sm:mb-1">Fast</div>
              <div className="text-[9px] sm:text-xs md:text-sm text-white/60 uppercase tracking-wider">Delivery</div>
            </div>
          </div>

          {/* Main Heading - Mobile Optimized */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-bold tracking-tight px-2">
            <span className="block text-white mb-1 sm:mb-2 animate-fade-in-up">
              RITUAL
            </span>
            <span className="block bg-gradient-to-r from-accent via-crimson to-purple-500 bg-clip-text text-transparent animate-gradient bg-[length:200%_200%]">
              WEARS
            </span>
          </h1>

          {/* Tagline */}
          <p className="text-base sm:text-xl md:text-2xl lg:text-3xl text-white/90 font-light animate-fade-in-up animation-delay-200 px-4 leading-relaxed">
            Ancient Symbols. Modern Streetwear.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-2 sm:pt-4 animate-fade-in-up animation-delay-600 px-4 max-w-md sm:max-w-none mx-auto">
            <Button
              size="lg"
              onClick={() => navigate("/shop")}
              className="w-full sm:w-auto min-h-[52px] sm:min-h-[48px] text-base sm:text-sm font-semibold tracking-wide touch-manipulation"
            >
              SHOP NOW
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate("/shop")}
              className="w-full sm:w-auto min-h-[52px] sm:min-h-[48px] text-base sm:text-sm font-semibold tracking-wide border-white/20 hover:bg-white/10 touch-manipulation"
            >
              EXPLORE COLLECTION
            </Button>
          </div>

          {/* Limited Edition Badge - Mobile Optimized */}
          <div className="mt-4 sm:mt-6 md:mt-8 inline-flex items-center gap-2 px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-full bg-accent/10 border border-accent/30 backdrop-blur-sm animate-fade-in-up animation-delay-800">
            <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 text-accent flex-shrink-0" />
            <span className="text-[10px] sm:text-xs md:text-sm font-semibold text-white">Limited Edition - Only 50 Pieces Left!</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator - Hidden on mobile */}
      <div className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-white/60 animate-bounce">
        <span className="text-xs uppercase tracking-wider">Discover More</span>
        <div className="w-px h-8 bg-white/40" />
      </div>
    </section>
  );
};

export default Hero;
