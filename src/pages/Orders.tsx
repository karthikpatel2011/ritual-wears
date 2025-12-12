import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, getUserOrders, Order } from "@/lib/storage";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Package, Loader2, ShoppingBag, MapPin, Phone, Mail, Calendar, Hash } from "lucide-react";
import { toast } from "sonner";

const Orders = () => {
    const navigate = useNavigate();
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        try {
            setIsLoading(true);
            const currentUser = await getCurrentUser();

            console.log('Current user:', currentUser);

            if (!currentUser) {
                toast.error("Please sign in to view your orders");
                navigate("/");
                return;
            }

            setUser(currentUser);
            console.log('Fetching orders for user:', currentUser.uid);
            const userOrders = await getUserOrders(currentUser.uid);
            console.log('Orders fetched:', userOrders);
            console.log('Number of orders:', userOrders.length);
            setOrders(userOrders);
        } catch (error) {
            console.error('Error loading orders:', error);
            toast.error("Failed to load orders");
        } finally {
            setIsLoading(false);
        }
    };

    const getStatusColor = (status: Order['status']) => {
        switch (status) {
            case 'pending':
                return 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20';
            case 'processing':
                return 'bg-blue-500/10 text-blue-600 border-blue-500/20';
            case 'shipped':
                return 'bg-purple-500/10 text-purple-600 border-purple-500/20';
            case 'delivered':
                return 'bg-green-500/10 text-green-600 border-green-500/20';
            case 'cancelled':
                return 'bg-red-500/10 text-red-600 border-red-500/20';
            default:
                return 'bg-gray-500/10 text-gray-600 border-gray-500/20';
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-accent" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="pt-24 pb-16">
                <div className="container mx-auto px-6 max-w-5xl">
                    {/* Page Header */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h1 className="text-4xl font-serif mb-2">My Orders</h1>
                                <p className="text-muted-foreground">
                                    Track and manage your orders
                                </p>
                            </div>
                            <Button
                                variant="outline"
                                onClick={() => navigate("/shop")}
                                className="gap-2"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                Continue Shopping
                            </Button>
                        </div>
                        <Separator />
                    </div>

                    {/* Orders List */}
                    {orders.length === 0 ? (
                        <Card className="border-dashed">
                            <CardContent className="flex flex-col items-center justify-center py-16">
                                <ShoppingBag className="w-16 h-16 text-muted-foreground mb-4 opacity-50" />
                                <h2 className="text-2xl font-serif mb-2">No Orders Yet</h2>
                                <p className="text-muted-foreground mb-6 text-center max-w-md">
                                    Start shopping to see your orders here!
                                </p>
                                <Button onClick={() => navigate("/shop")} size="lg">
                                    Browse Products
                                </Button>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="space-y-6">
                            {orders.map((order) => (
                                <Card key={order.id} className="overflow-hidden">
                                    {/* Order Header */}
                                    <CardHeader className="bg-muted/30 border-b">
                                        <div className="flex flex-wrap items-start justify-between gap-4">
                                            <div className="space-y-3">
                                                <div className="flex items-center gap-3">
                                                    <Badge variant="outline" className={`${getStatusColor(order.status)} border font-medium px-3 py-1`}>
                                                        {order.status.toUpperCase()}
                                                    </Badge>
                                                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                                                        <Calendar className="w-3.5 h-3.5" />
                                                        {formatDate(order.createdAt)}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                    <Hash className="w-4 h-4" />
                                                    <span className="font-mono">{order.id}</span>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-sm text-muted-foreground mb-1">Total Amount</p>
                                                <p className="text-3xl font-serif text-accent">
                                                    ₹{order.totalAmount.toLocaleString('en-IN')}
                                                </p>
                                            </div>
                                        </div>
                                    </CardHeader>

                                    <CardContent className="p-6">
                                        {/* Order Items - Clean List */}
                                        <div className="mb-6">
                                            <h3 className="font-semibold mb-4 flex items-center gap-2">
                                                <Package className="w-4 h-4" />
                                                Items ({order.items.length})
                                            </h3>
                                            <div className="space-y-3">
                                                {order.items.map((item, index) => (
                                                    <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                                                        <div className="flex-1">
                                                            <h4 className="font-medium">{item.name}</h4>
                                                            <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                                                                <span>Qty: {item.quantity}</span>
                                                                {item.selectedSize && (
                                                                    <>
                                                                        <span>•</span>
                                                                        <span>Size: {item.selectedSize}</span>
                                                                    </>
                                                                )}
                                                                <span>•</span>
                                                                <span>₹{item.price.toLocaleString('en-IN')} each</span>
                                                            </div>
                                                        </div>
                                                        <div className="text-right">
                                                            <p className="font-semibold">
                                                                ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                                            </p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <Separator className="my-6" />

                                        {/* Shipping Address */}
                                        <div>
                                            <h3 className="font-semibold mb-4 flex items-center gap-2">
                                                <MapPin className="w-4 h-4" />
                                                Shipping Details
                                            </h3>
                                            <div className="grid md:grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <div className="flex items-start gap-2">
                                                        <MapPin className="w-4 h-4 mt-0.5 text-muted-foreground" />
                                                        <div className="text-sm">
                                                            <p className="font-medium">{order.shippingAddress.fullName}</p>
                                                            <p className="text-muted-foreground">{order.shippingAddress.address}</p>
                                                            <p className="text-muted-foreground">
                                                                {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <div className="flex items-center gap-2 text-sm">
                                                        <Phone className="w-4 h-4 text-muted-foreground" />
                                                        <span>{order.shippingAddress.mobile}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-sm">
                                                        <Mail className="w-4 h-4 text-muted-foreground" />
                                                        <span>{order.shippingAddress.email}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Orders;
