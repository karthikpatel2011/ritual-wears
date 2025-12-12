import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProducts, Product } from "@/lib/storage";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { toast } from "sonner";

const ProductsSection = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data.slice(0, 4));
    } catch (error: any) {
      console.error("Error loading products:", error);
      window.localStorage.setItem('lastError', error.message || JSON.stringify(error));
      toast.error("Failed to load products. Check connection.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddTestProduct = async () => {
    try {
      toast.info("Creating test product...");
      await import("@/lib/storage").then(m => m.addProduct({
        name: "Mobile Test Product",
        price: 999,
        category: "tees",
        description: "Created from mobile",
        image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80",
        in_stock: true,
        tag: "Mobile Test"
      }));
      toast.success("Test product created!");
      loadProducts();
    } catch (e: any) {
      toast.error("Failed to create: " + e.message);
      window.localStorage.setItem('lastError', "Create failed: " + e.message);
    }
  };

  if (isLoading) {
    return (
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground">Loading products...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-crimson/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-4">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium">Featured Collection</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif mb-4">
            Latest Drops
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Exclusive streetwear pieces inspired by ancient mythology
          </p>
        </div>

        {/* Products Grid */}
        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-6">No products available yet</p>
            <Button onClick={() => navigate("/admin/dashboard")}>
              Add Products
            </Button>

            {/* Debug Info */}
            <div className="mt-8 p-4 bg-black/50 rounded text-xs text-left font-mono max-w-md mx-auto">
              <p className="text-red-400 font-bold mb-2">DEBUG INFO:</p>
              <p>Loading: {isLoading ? 'Yes' : 'No'}</p>
              <p>Products Count: {products.length}</p>
              <p>Project ID: {import.meta.env.VITE_FIREBASE_PROJECT_ID}</p>
              <p>Last Error: {window.localStorage.getItem('lastError') || 'None'}</p>
              <Button
                variant="outline"
                size="sm"
                className="mt-2 h-6 text-xs"
                onClick={() => window.location.reload()}
              >
                Refresh Page
              </Button>
              <Button
                variant="destructive"
                size="sm"
                className="mt-2 h-6 text-xs ml-2"
                onClick={handleAddTestProduct}
              >
                Create Mobile Test Product
              </Button>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {products.map((product) => (
                <div
                  key={product.id}
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="group cursor-pointer"
                >
                  {/* Product Card */}
                  <div className="relative overflow-hidden rounded-lg bg-card border border-border hover:border-accent/50 transition-all duration-300">
                    {/* Image */}
                    <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />

                      {/* Overlay on hover */}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <Button variant="outline" className="bg-white text-black hover:bg-white/90">
                          View Details
                        </Button>
                      </div>

                      {/* Tag */}
                      {product.tag && (
                        <div className="absolute top-3 left-3 px-3 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-full">
                          {product.tag}
                        </div>
                      )}

                      {/* Stock status */}
                      {!product.in_stock && (
                        <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
                          <span className="text-white font-semibold">Out of Stock</span>
                        </div>
                      )}
                    </div>

                    {/* Product Info - Mobile Optimized */}
                    <div className="p-3 sm:p-4">
                      <h3 className="font-semibold text-base sm:text-lg mb-1 sm:mb-2 group-hover:text-accent transition-colors line-clamp-2">
                        {product.name}
                      </h3>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xl sm:text-2xl font-serif text-accent">
                          ₹{product.price.toLocaleString("en-IN")}
                        </span>
                        <span className="text-xs sm:text-sm text-muted-foreground capitalize">
                          {product.category}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* View All Button */}
            <div className="text-center">
              <Button
                size="lg"
                onClick={() => navigate("/shop")}
                className="group px-8"
              >
                View All Products
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default ProductsSection;
