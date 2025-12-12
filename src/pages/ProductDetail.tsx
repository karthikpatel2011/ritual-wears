import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { getProductById, Product } from "@/lib/storage";
import { ArrowLeft, ShoppingCart, Heart, Share2, Loader2 } from "lucide-react";
import { toast } from "sonner";

const ProductDetail = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [product, setProduct] = useState<Product | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedSize, setSelectedSize] = useState("M");

    useEffect(() => {
        if (id) {
            loadProduct(id);
        }
    }, [id]);

    const loadProduct = async (productId: string) => {
        try {
            setIsLoading(true);
            const data = await getProductById(productId);
            setProduct(data);
        } catch (error) {
            console.error('Error loading product:', error);
            toast.error('Failed to load product');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAddToCart = () => {
        toast.success(`Added ${product?.name} to cart!`);
    };

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: product?.name,
                text: `Check out ${product?.name} at Ritual Wears`,
                url: window.location.href,
            });
        } else {
            navigator.clipboard.writeText(window.location.href);
            toast.success('Link copied to clipboard!');
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-accent" />
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen bg-background">
                <Header />
                <div className="container mx-auto px-6 py-24 text-center">
                    <h1 className="text-3xl font-serif mb-4">Product Not Found</h1>
                    <p className="text-muted-foreground mb-8">
                        The product you're looking for doesn't exist.
                    </p>
                    <Button onClick={() => navigate("/shop")}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Shop
                    </Button>
                </div>
                <Footer />
            </div>
        );
    }

    const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="pt-20">
                {/* Back Button */}
                <div className="container mx-auto px-6 py-6">
                    <Button
                        variant="ghost"
                        onClick={() => navigate("/shop")}
                        className="gap-2"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Shop
                    </Button>
                </div>

                {/* Product Details */}
                <section className="py-12 lg:py-16">
                    <div className="container mx-auto px-6 lg:px-12">
                        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
                            {/* Product Image */}
                            <div className="relative aspect-square bg-card rounded-lg overflow-hidden group">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                {product.tag && (
                                    <div className="absolute top-6 left-6 bg-accent text-accent-foreground px-4 py-2 text-xs tracking-[0.2em] uppercase font-sans">
                                        {product.tag}
                                    </div>
                                )}
                                {!product.in_stock && (
                                    <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                                        <span className="text-2xl font-serif">Out of Stock</span>
                                    </div>
                                )}
                            </div>

                            {/* Product Info */}
                            <div className="flex flex-col">
                                {/* Category */}
                                <div className="text-xs tracking-[0.3em] uppercase text-accent font-sans mb-4">
                                    {product.category}
                                </div>

                                {/* Name */}
                                <h1 className="font-serif text-4xl lg:text-5xl mb-6">
                                    {product.name}
                                </h1>

                                {/* Price */}
                                <div className="text-3xl font-light mb-8">
                                    ₹{product.price.toLocaleString("en-IN")}
                                </div>

                                {/* Description */}
                                {product.description && (
                                    <p className="text-muted-foreground leading-relaxed mb-8">
                                        {product.description}
                                    </p>
                                )}

                                {/* Size Selection */}
                                {product.category !== "accessories" && (
                                    <div className="mb-8">
                                        <label className="text-sm tracking-[0.2em] uppercase mb-4 block">
                                            Select Size
                                        </label>
                                        <div className="flex gap-3">
                                            {sizes.map((size) => (
                                                <button
                                                    key={size}
                                                    onClick={() => setSelectedSize(size)}
                                                    className={`w-12 h-12 border transition-colors ${selectedSize === size
                                                        ? "border-accent bg-accent text-accent-foreground"
                                                        : "border-border hover:border-accent"
                                                        }`}
                                                >
                                                    {size}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Actions */}
                                <div className="flex gap-4 mb-8">
                                    <Button
                                        size="lg"
                                        className="flex-1"
                                        onClick={handleAddToCart}
                                        disabled={!product.in_stock}
                                    >
                                        <ShoppingCart className="w-4 h-4 mr-2" />
                                        {product.in_stock ? "Add to Cart" : "Out of Stock"}
                                    </Button>
                                    <Button
                                        size="lg"
                                        variant="outline"
                                        onClick={() => toast.success("Added to wishlist!")}
                                    >
                                        <Heart className="w-4 h-4" />
                                    </Button>
                                    <Button
                                        size="lg"
                                        variant="outline"
                                        onClick={handleShare}
                                    >
                                        <Share2 className="w-4 h-4" />
                                    </Button>
                                </div>

                                {/* Product Details */}
                                <div className="border-t border-border pt-8 space-y-4">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Category</span>
                                        <span className="capitalize">{product.category}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Availability</span>
                                        <span className={product.in_stock ? "text-green-500" : "text-red-500"}>
                                            {product.in_stock ? "In Stock" : "Out of Stock"}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">SKU</span>
                                        <span className="font-mono text-xs">{product.id}</span>
                                    </div>
                                </div>

                                {/* Additional Info */}
                                <div className="mt-8 p-6 bg-card/50 rounded-lg space-y-3 text-sm">
                                    <p className="flex items-start gap-2">
                                        <span className="text-accent">✓</span>
                                        <span>Free shipping on orders over ₹2,999</span>
                                    </p>
                                    <p className="flex items-start gap-2">
                                        <span className="text-accent">✓</span>
                                        <span>Easy returns within 7 days</span>
                                    </p>
                                    <p className="flex items-start gap-2">
                                        <span className="text-accent">✓</span>
                                        <span>Premium quality materials</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default ProductDetail;
