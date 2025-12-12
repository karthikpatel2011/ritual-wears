import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { getProducts, Product } from "@/lib/storage";
import { Package } from "lucide-react";

const Shop = () => {
    const navigate = useNavigate();
    const [allProducts, setAllProducts] = useState<Product[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<string>("all");
    const [sortBy, setSortBy] = useState<string>("featured");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            setIsLoading(true);
            const data = await getProducts();
            setAllProducts(data);
        } catch (error) {
            console.error('Error loading products:', error);
            setAllProducts([]);
        } finally {
            setIsLoading(false);
        }
    };

    // Filter products
    const filteredProducts = allProducts.filter((product) => {
        if (selectedCategory === "all") return true;
        return product.category === selectedCategory;
    });

    // Sort products
    const sortedProducts = [...filteredProducts].sort((a, b) => {
        switch (sortBy) {
            case "price-low":
                return a.price - b.price;
            case "price-high":
                return b.price - a.price;
            case "name":
                return a.name.localeCompare(b.name);
            default:
                return 0;
        }
    });

    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="pt-16 sm:pt-20">
                {/* Hero Section - Redesigned */}
                <section className="relative py-12 sm:py-16 md:py-20 lg:py-32 overflow-hidden bg-gradient-to-br from-black via-zinc-900 to-black">
                    {/* Animated background elements */}
                    <div className="absolute inset-0">
                        <div className="absolute top-0 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" />
                        <div className="absolute bottom-0 right-1/4 w-64 h-64 md:w-96 md:h-96 bg-crimson/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
                    </div>

                    {/* Grid pattern overlay */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem]" />

                    <div className="container mx-auto px-4 sm:px-6 relative z-10">
                        <div className="max-w-4xl mx-auto text-center space-y-4 sm:space-y-6 md:space-y-8">
                            {/* Badge */}
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                                <Package className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent" />
                                <span className="text-xs sm:text-sm font-medium text-white">Premium Collection</span>
                            </div>

                            {/* Main Heading */}
                            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold text-white tracking-tight px-2">
                                Shop All <span className="bg-gradient-to-r from-accent via-crimson to-purple-500 bg-clip-text text-transparent">Rituals</span>
                            </h1>

                            {/* Description */}
                            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/80 max-w-2xl mx-auto leading-relaxed px-4">
                                Discover streetwear infused with ancient symbols and modern design
                            </p>

                            {/* Stats */}
                            <div className="flex items-center justify-center gap-4 sm:gap-6 md:gap-8 pt-2 sm:pt-4">
                                <div className="text-center">
                                    <div className="text-xl sm:text-2xl md:text-3xl font-bold text-accent mb-0.5 sm:mb-1">{allProducts.length}</div>
                                    <div className="text-[10px] sm:text-xs md:text-sm text-white/60 uppercase tracking-wider">Products</div>
                                </div>
                                <div className="h-8 sm:h-10 md:h-12 w-px bg-white/20" />
                                <div className="text-center">
                                    <div className="text-xl sm:text-2xl md:text-3xl font-bold text-accent mb-0.5 sm:mb-1">100%</div>
                                    <div className="text-[10px] sm:text-xs md:text-sm text-white/60 uppercase tracking-wider">Authentic</div>
                                </div>
                                <div className="h-8 sm:h-10 md:h-12 w-px bg-white/20" />
                                <div className="text-center">
                                    <div className="text-xl sm:text-2xl md:text-3xl font-bold text-accent mb-0.5 sm:mb-1">24/7</div>
                                    <div className="text-[10px] sm:text-xs md:text-sm text-white/60 uppercase tracking-wider">Support</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Filters & Products */}
                <section className="py-12 lg:py-16">
                    <div className="container mx-auto px-6 lg:px-12">
                        {/* Filter Bar - Mobile Optimized */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-6 mb-8 sm:mb-12 pb-6 sm:pb-8 border-b border-border">
                            <div className="flex flex-wrap gap-2 sm:gap-3 w-full sm:w-auto">
                                <Button
                                    variant={selectedCategory === "all" ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setSelectedCategory("all")}
                                    className="tracking-wider text-xs sm:text-sm min-h-[36px] sm:min-h-0"
                                >
                                    All
                                </Button>
                                <Button
                                    variant={selectedCategory === "tees" ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setSelectedCategory("tees")}
                                    className="tracking-wider text-xs sm:text-sm min-h-[36px] sm:min-h-0"
                                >
                                    Tees
                                </Button>
                                <Button
                                    variant={selectedCategory === "hoodies" ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setSelectedCategory("hoodies")}
                                    className="tracking-wider text-xs sm:text-sm min-h-[36px] sm:min-h-0"
                                >
                                    Hoodies
                                </Button>
                                <Button
                                    variant={selectedCategory === "jackets" ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setSelectedCategory("jackets")}
                                    className="tracking-wider text-xs sm:text-sm min-h-[36px] sm:min-h-0"
                                >
                                    Jackets
                                </Button>
                                <Button
                                    variant={selectedCategory === "oversized" ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setSelectedCategory("oversized")}
                                    className="tracking-wider text-xs sm:text-sm min-h-[36px] sm:min-h-0"
                                >
                                    Oversized
                                </Button>
                                <Button
                                    variant={selectedCategory === "limited" ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setSelectedCategory("limited")}
                                    className="tracking-wider text-xs sm:text-sm min-h-[36px] sm:min-h-0"
                                >
                                    Limited
                                </Button>
                                <Button
                                    variant={selectedCategory === "streetwear" ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setSelectedCategory("streetwear")}
                                    className="tracking-wider text-xs sm:text-sm min-h-[36px] sm:min-h-0"
                                >
                                    Streetwear
                                </Button>
                                <Button
                                    variant={selectedCategory === "accessories" ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setSelectedCategory("accessories")}
                                    className="tracking-wider text-xs sm:text-sm min-h-[36px] sm:min-h-0"
                                >
                                    Accessories
                                </Button>
                            </div>

                            <div className="flex items-center gap-4">
                                <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                                    Sort By
                                </span>
                                <Select value={sortBy} onValueChange={setSortBy}>
                                    <SelectTrigger className="w-[180px]">
                                        <SelectValue placeholder="Featured" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="featured">Featured</SelectItem>
                                        <SelectItem value="price-low">Price: Low to High</SelectItem>
                                        <SelectItem value="price-high">Price: High to Low</SelectItem>
                                        <SelectItem value="name">Name: A to Z</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {/* Products Count */}
                        <div className="mb-8">
                            <p className="text-sm text-muted-foreground">
                                Showing {sortedProducts.length} {sortedProducts.length === 1 ? 'product' : 'products'}
                            </p>
                        </div>

                        {/* Products Grid */}
                        {allProducts.length === 0 ? (
                            <div className="text-center py-20">
                                <Package className="w-16 h-16 mx-auto text-muted-foreground mb-6" />
                                <h3 className="text-2xl font-serif mb-4">No Products Available</h3>
                                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                                    The product catalog is currently empty. Check back soon for new arrivals!
                                </p>
                                <Button onClick={() => navigate("/")}>
                                    Return to Home
                                </Button>
                            </div>
                        ) : (
                            <>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-6 lg:gap-8">
                                    {sortedProducts.map((product, index) => (
                                        <div
                                            key={product.id}
                                            className="animate-fade-up"
                                            style={{ animationDelay: `${index * 0.05}s` }}
                                        >
                                            <ProductCard {...product} />
                                        </div>
                                    ))}
                                </div>

                                {/* Empty State for filtered results */}
                                {sortedProducts.length === 0 && (
                                    <div className="text-center py-20">
                                        <p className="text-lg text-muted-foreground mb-6">
                                            No products found in this category.
                                        </p>
                                        <Button onClick={() => setSelectedCategory("all")}>
                                            View All Products
                                        </Button>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-16 lg:py-24 bg-card/20 border-y border-border">
                    <div className="container mx-auto px-6 lg:px-12 text-center">
                        <h2 className="font-serif text-3xl lg:text-4xl mb-4">
                            Can't Find What You're Looking For?
                        </h2>
                        <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                            Join our community to get early access to new drops and exclusive designs.
                        </p>
                        <Button variant="hero" size="lg" onClick={() => navigate("/#footer")}>
                            Contact Us
                        </Button>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default Shop;
