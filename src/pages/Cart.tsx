import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

const Cart = () => {
    const navigate = useNavigate();
    const { items, updateQuantity, removeFromCart, clearCart, totalItems, totalPrice } = useCart();

    const handleCheckout = () => {
        if (items.length === 0) {
            toast.error("Your cart is empty!");
            return;
        }
        navigate("/checkout");
    };

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-background">
                <Header />
                <div className="container mx-auto px-6 py-24 text-center">
                    <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-6" />
                    <h1 className="text-3xl font-serif mb-4">Your Cart is Empty</h1>
                    <p className="text-muted-foreground mb-8">
                        Looks like you haven't added anything to your cart yet.
                    </p>
                    <Button onClick={() => navigate("/shop")} size="lg">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Continue Shopping
                    </Button>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="pt-20">
                {/* Page Header */}
                <section className="py-12 border-b border-border">
                    <div className="container mx-auto px-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-4xl font-serif mb-2">Shopping Cart</h1>
                                <p className="text-muted-foreground">
                                    {totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart
                                </p>
                            </div>
                            <Button
                                variant="ghost"
                                onClick={() => navigate("/shop")}
                                className="gap-2"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                Continue Shopping
                            </Button>
                        </div>
                    </div>
                </section>

                {/* Cart Items */}
                <section className="py-12">
                    <div className="container mx-auto px-6">
                        <div className="grid lg:grid-cols-3 gap-12">
                            {/* Items List */}
                            <div className="lg:col-span-2 space-y-6">
                                {items.map((item) => (
                                    <div
                                        key={`${item.id}-${item.selectedSize}`}
                                        className="flex gap-6 p-6 bg-card rounded-lg border border-border"
                                    >
                                        {/* Product Image */}
                                        <div className="w-32 h-32 flex-shrink-0 bg-muted rounded-lg overflow-hidden">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>

                                        {/* Product Info */}
                                        <div className="flex-1">
                                            <div className="flex justify-between mb-2">
                                                <div>
                                                    <h3 className="font-serif text-xl mb-1">{item.name}</h3>
                                                    <p className="text-sm text-muted-foreground capitalize">
                                                        {item.category}
                                                        {item.selectedSize && ` • Size: ${item.selectedSize}`}
                                                    </p>
                                                </div>
                                                <button
                                                    onClick={() => removeFromCart(item.id!)}
                                                    className="text-muted-foreground hover:text-destructive transition-colors"
                                                >
                                                    <Trash2 className="w-5 h-5" />
                                                </button>
                                            </div>

                                            <div className="flex items-center justify-between mt-4">
                                                {/* Quantity Controls */}
                                                <div className="flex items-center gap-3">
                                                    <button
                                                        onClick={() => updateQuantity(item.id!, item.quantity - 1)}
                                                        className="w-8 h-8 flex items-center justify-center border border-border hover:bg-accent hover:text-accent-foreground transition-colors"
                                                    >
                                                        <Minus className="w-4 h-4" />
                                                    </button>
                                                    <span className="w-12 text-center font-medium">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id!, item.quantity + 1)}
                                                        className="w-8 h-8 flex items-center justify-center border border-border hover:bg-accent hover:text-accent-foreground transition-colors"
                                                    >
                                                        <Plus className="w-4 h-4" />
                                                    </button>
                                                </div>

                                                {/* Price */}
                                                <div className="text-right">
                                                    <p className="text-xl font-serif">
                                                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                                    </p>
                                                    {item.quantity > 1 && (
                                                        <p className="text-sm text-muted-foreground">
                                                            ₹{item.price.toLocaleString('en-IN')} each
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {/* Clear Cart Button */}
                                <Button
                                    variant="ghost"
                                    onClick={() => {
                                        if (window.confirm('Are you sure you want to clear your cart?')) {
                                            clearCart();
                                            toast.success('Cart cleared');
                                        }
                                    }}
                                    className="w-full"
                                >
                                    Clear Cart
                                </Button>
                            </div>

                            {/* Order Summary */}
                            <div className="lg:col-span-1">
                                <div className="bg-card p-6 rounded-lg border border-border sticky top-24">
                                    <h2 className="text-2xl font-serif mb-6">Order Summary</h2>

                                    <div className="space-y-4 mb-6">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Subtotal</span>
                                            <span>₹{totalPrice.toLocaleString('en-IN')}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Shipping</span>
                                            <span className="text-green-500">FREE</span>
                                        </div>
                                        <div className="border-t border-border pt-4">
                                            <div className="flex justify-between text-lg font-serif">
                                                <span>Total</span>
                                                <span>₹{totalPrice.toLocaleString('en-IN')}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <Button
                                        size="lg"
                                        className="w-full mb-4"
                                        onClick={handleCheckout}
                                    >
                                        Proceed to Checkout
                                    </Button>

                                    <div className="space-y-3 text-sm text-muted-foreground">
                                        <p className="flex items-start gap-2">
                                            <span className="text-accent">✓</span>
                                            <span>Free shipping on all orders</span>
                                        </p>
                                        <p className="flex items-start gap-2">
                                            <span className="text-accent">✓</span>
                                            <span>Easy returns within 7 days</span>
                                        </p>
                                        <p className="flex items-start gap-2">
                                            <span className="text-accent">✓</span>
                                            <span>Secure checkout</span>
                                        </p>
                                    </div>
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

export default Cart;
