import { useNavigate } from "react-router-dom";
import { ShoppingCart, Zap } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/contexts/CartContext";

interface ProductCardProps {
  id?: string;
  name: string;
  price: number;
  image: string;
  tag?: string;
  category?: "tees" | "hoodies" | "jackets" | "accessories";
}

const ProductCard = ({ id, name, price, image, tag, category = "tees" }: ProductCardProps) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleClick = () => {
    if (id) {
      navigate(`/product/${id}`);
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (id) {
      addToCart({ id, name, price, image, tag, category, in_stock: true, created_at: new Date().toISOString() });
      toast.success(`Added ${name} to cart!`);
    }
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (id) {
      addToCart({ id, name, price, image, tag, category, in_stock: true, created_at: new Date().toISOString() });
      toast.success("Added to cart! Redirecting...");
      setTimeout(() => navigate("/cart"), 500);
    }
  };

  return (
    <article className="group relative cursor-pointer" onClick={handleClick}>
      {/* Image container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-card border-glow">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-background/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Tag */}
        {tag && (
          <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-crimson/90 px-2 py-1 sm:px-3 sm:py-1">
            <span className="text-[10px] sm:text-xs tracking-[0.15em] uppercase text-foreground">
              {tag}
            </span>
          </div>
        )}
      </div>

      {/* Action buttons below image - always visible */}
      <div className="mt-2 sm:mt-3">
        <div className="flex gap-2">
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-foreground text-background px-3 py-2.5 sm:px-4 sm:py-3 text-[10px] sm:text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors duration-300 flex items-center justify-center gap-1.5 sm:gap-2 touch-manipulation"
          >
            <ShoppingCart className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
            <span className="hidden xs:inline sm:inline">Add to Cart</span>
            <span className="xs:hidden sm:hidden">Add</span>
          </button>
          <button
            onClick={handleBuyNow}
            className="flex-1 bg-accent text-accent-foreground px-3 py-2.5 sm:px-4 sm:py-3 text-[10px] sm:text-xs tracking-[0.2em] uppercase hover:bg-accent/90 transition-colors duration-300 flex items-center justify-center gap-1.5 sm:gap-2 touch-manipulation"
          >
            <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
            <span className="hidden xs:inline sm:inline">Buy Now</span>
            <span className="xs:hidden sm:hidden">Buy</span>
          </button>
        </div>
      </div>

      {/* Product info */}
      <div className="mt-2 sm:mt-3 space-y-1 sm:space-y-2">
        <h3 className="font-serif text-base sm:text-lg tracking-wide group-hover:text-accent transition-colors duration-300 line-clamp-1">
          {name}
        </h3>
        <p className="text-sm sm:text-base text-muted-foreground font-sans font-semibold">
          ₹{price.toLocaleString('en-IN')}
        </p>
      </div>

      {/* Decorative corner */}
      <div className="absolute top-0 right-0 w-6 h-6 sm:w-8 sm:h-8 border-t border-r border-transparent group-hover:border-crimson/50 transition-colors duration-500" />
      <div className="absolute bottom-0 left-0 w-6 h-6 sm:w-8 sm:h-8 border-b border-l border-transparent group-hover:border-accent/50 transition-colors duration-500" />
    </article>
  );
};

export default ProductCard;

