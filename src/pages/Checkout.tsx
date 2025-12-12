import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { getCurrentUser, createOrder } from "@/lib/storage";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AuthModal from "@/components/AuthModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Loader2, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

const Checkout = () => {
    const navigate = useNavigate();
    const { items, totalPrice, clearCart } = useCart();
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [isCheckingAuth, setIsCheckingAuth] = useState(true);
    const [isProcessing, setIsProcessing] = useState(false);
    const [user, setUser] = useState<any>(null);

    const [formData, setFormData] = useState({
        fullName: "",
        mobile: "",
        email: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
    });

    useEffect(() => {
        checkAuthentication();
    }, []);

    const checkAuthentication = async () => {
        const currentUser = await getCurrentUser();
        if (!currentUser) {
            setIsAuthModalOpen(true);
            setIsCheckingAuth(false);
            return;
        }
        setUser(currentUser);
        setFormData((prev) => ({ ...prev, email: currentUser.email || "" }));
        setIsCheckingAuth(false);
    };

    const handleAuthSuccess = async () => {
        const currentUser = await getCurrentUser();
        setUser(currentUser);
        setFormData((prev) => ({ ...prev, email: currentUser?.email || "" }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        try {
            // Validate user is logged in
            if (!user || !user.uid) {
                toast.error("Please sign in to place an order");
                setIsAuthModalOpen(true);
                setIsProcessing(false);
                return;
            }

            // Validate cart has items
            if (items.length === 0) {
                toast.error("Your cart is empty");
                setIsProcessing(false);
                return;
            }

            console.log('Creating order with user:', user.uid);
            console.log('Cart items:', items);

            // Create order in Firestore
            const order = await createOrder({
                userId: user.uid,
                userEmail: user.email || formData.email,
                items: items.map(item => ({
                    productId: item.id || 'unknown',
                    name: item.name || 'Unknown Product',
                    price: item.price || 0,
                    quantity: item.quantity || 1,
                    image: item.image || '',
                    selectedSize: item.selectedSize || undefined
                })),
                shippingAddress: {
                    fullName: formData.fullName,
                    mobile: formData.mobile,
                    email: formData.email,
                    address: formData.address,
                    city: formData.city,
                    state: formData.state,
                    pincode: formData.pincode
                },
                totalAmount: totalPrice,
                status: 'pending'
            });

            if (order) {
                console.log('Order created successfully:', order.id);
                toast.success("Order placed successfully!");
                clearCart();
                setIsProcessing(false);
                navigate("/orders");
            } else {
                throw new Error('Order creation returned null');
            }
        } catch (error: any) {
            console.error('Error placing order:', error);
            console.error('Error details:', error.message, error.code);
            toast.error(`Failed to place order: ${error.message || 'Please try again'}`);
            setIsProcessing(false);
        }
    };

    if (isCheckingAuth) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-accent" />
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-background">
                <Header />
                <div className="container mx-auto px-6 py-24 text-center">
                    <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-6" />
                    <h1 className="text-3xl font-serif mb-4">Your Cart is Empty</h1>
                    <p className="text-muted-foreground mb-8">
                        Add some items to your cart before checking out.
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
                                <h1 className="text-4xl font-serif mb-2">Checkout</h1>
                                <p className="text-muted-foreground">
                                    Complete your order
                                </p>
                            </div>
                            <Button
                                variant="ghost"
                                onClick={() => navigate("/cart")}
                                className="gap-2"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                Back to Cart
                            </Button>
                        </div>
                    </div>
                </section>

                {/* Checkout Form */}
                <section className="py-12">
                    <div className="container mx-auto px-6">
                        <div className="grid lg:grid-cols-3 gap-12">
                            {/* Shipping Address Form */}
                            <div className="lg:col-span-2">
                                <div className="bg-card p-8 rounded-lg border border-border">
                                    <h2 className="text-2xl font-serif mb-6">Shipping Address</h2>

                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="grid sm:grid-cols-2 gap-6">
                                            <div>
                                                <Label htmlFor="fullName">Full Name *</Label>
                                                <Input
                                                    id="fullName"
                                                    value={formData.fullName}
                                                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                                    placeholder="John Doe"
                                                    required
                                                />
                                            </div>

                                            <div>
                                                <Label htmlFor="mobile">Mobile Number *</Label>
                                                <Input
                                                    id="mobile"
                                                    type="tel"
                                                    value={formData.mobile}
                                                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                                                    placeholder="+91 98765 43210"
                                                    required
                                                    pattern="[0-9+\s-]{10,15}"
                                                />
                                                <p className="text-xs text-muted-foreground mt-1">
                                                    For delivery updates
                                                </p>
                                            </div>
                                        </div>

                                        <div>
                                            <Label htmlFor="email">Email *</Label>
                                            <Input
                                                id="email"
                                                type="email"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                placeholder="you@example.com"
                                                required
                                                disabled={!!user?.email}
                                            />
                                        </div>

                                        <div>
                                            <Label htmlFor="address">Street Address *</Label>
                                            <Textarea
                                                id="address"
                                                value={formData.address}
                                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                                placeholder="House/Flat No., Building Name, Street"
                                                required
                                                rows={3}
                                            />
                                        </div>

                                        <div className="grid sm:grid-cols-3 gap-6">
                                            <div>
                                                <Label htmlFor="city">City *</Label>
                                                <Input
                                                    id="city"
                                                    value={formData.city}
                                                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                                    placeholder="Mumbai"
                                                    required
                                                />
                                            </div>

                                            <div>
                                                <Label htmlFor="state">State *</Label>
                                                <Input
                                                    id="state"
                                                    value={formData.state}
                                                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                                                    placeholder="Maharashtra"
                                                    required
                                                />
                                            </div>

                                            <div>
                                                <Label htmlFor="pincode">Pincode *</Label>
                                                <Input
                                                    id="pincode"
                                                    value={formData.pincode}
                                                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                                                    placeholder="400001"
                                                    required
                                                    pattern="[0-9]{6}"
                                                />
                                            </div>
                                        </div>

                                        <Button
                                            type="submit"
                                            size="lg"
                                            className="w-full"
                                            disabled={isProcessing}
                                        >
                                            {isProcessing ? (
                                                <>
                                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                                    Processing Order...
                                                </>
                                            ) : (
                                                `Place Order - ₹${totalPrice.toLocaleString('en-IN')}`
                                            )}
                                        </Button>
                                    </form>
                                </div>
                            </div>

                            {/* Order Summary */}
                            <div className="lg:col-span-1">
                                <div className="bg-card p-6 rounded-lg border border-border sticky top-24">
                                    <h2 className="text-2xl font-serif mb-6">Order Summary</h2>

                                    <div className="space-y-4 mb-6">
                                        {items.map((item) => (
                                            <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4">
                                                <div className="w-16 h-16 bg-muted rounded overflow-hidden flex-shrink-0">
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="font-medium text-sm">{item.name}</h4>
                                                    <p className="text-xs text-muted-foreground">
                                                        Qty: {item.quantity}
                                                        {item.selectedSize && ` • ${item.selectedSize}`}
                                                    </p>
                                                    <p className="text-sm font-serif mt-1">
                                                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="border-t border-border pt-4 space-y-3">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Subtotal</span>
                                            <span>₹{totalPrice.toLocaleString('en-IN')}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Shipping</span>
                                            <span className="text-green-500">FREE</span>
                                        </div>
                                        <div className="border-t border-border pt-3">
                                            <div className="flex justify-between text-lg font-serif">
                                                <span>Total</span>
                                                <span>₹{totalPrice.toLocaleString('en-IN')}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />

            {/* Auth Modal */}
            <AuthModal
                isOpen={isAuthModalOpen}
                onClose={() => {
                    setIsAuthModalOpen(false);
                    navigate("/cart");
                }}
                onSuccess={handleAuthSuccess}
            />
        </div>
    );
};

export default Checkout;
