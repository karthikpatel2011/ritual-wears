import { useState, useEffect } from "react";
import { getAllOrders, updateOrderStatus, Order } from "@/lib/storage";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Loader2, User, MapPin, Phone, Mail } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

const AdminOrders = () => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        setIsLoading(true);
        const data = await getAllOrders();
        setOrders(data);
        setIsLoading(false);
    };

    const handleStatusUpdate = async (orderId: string, newStatus: Order['status']) => {
        const success = await updateOrderStatus(orderId, newStatus);
        if (success) {
            toast.success("Order status updated!");
            loadOrders();
        } else {
            toast.error("Failed to update status");
        }
    };

    const getStatusColor = (status: Order['status']) => {
        switch (status) {
            case 'pending':
                return 'bg-yellow-500/10 text-yellow-500';
            case 'processing':
                return 'bg-blue-500/10 text-blue-500';
            case 'shipped':
                return 'bg-purple-500/10 text-purple-500';
            case 'delivered':
                return 'bg-green-500/10 text-green-500';
            case 'cancelled':
                return 'bg-red-500/10 text-red-500';
            default:
                return 'bg-gray-500/10 text-gray-500';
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
            <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-accent" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                        <Package className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{orders.length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Pending</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {orders.filter(o => o.status === 'pending').length}
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Processing</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {orders.filter(o => o.status === 'processing').length}
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Delivered</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {orders.filter(o => o.status === 'delivered').length}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Orders Table */}
            <Card>
                <CardHeader>
                    <CardTitle>All Orders</CardTitle>
                    <CardDescription>Manage customer orders and update status</CardDescription>
                </CardHeader>
                <CardContent>
                    {orders.length === 0 ? (
                        <div className="text-center py-12">
                            <Package className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                            <p className="text-muted-foreground">No orders yet</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {orders.map((order) => (
                                <div
                                    key={order.id}
                                    className="border border-border rounded-lg p-4 space-y-4"
                                >
                                    {/* Order Header */}
                                    <div className="flex flex-wrap items-center justify-between gap-4">
                                        <div className="flex items-center gap-4">
                                            <div>
                                                <p className="text-xs text-muted-foreground">Order ID</p>
                                                <p className="font-mono text-sm">{order.id}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-muted-foreground">Date</p>
                                                <p className="text-sm">{formatDate(order.createdAt)}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div>
                                                <p className="text-xs text-muted-foreground">Total</p>
                                                <p className="text-lg font-serif">
                                                    ₹{order.totalAmount.toLocaleString('en-IN')}
                                                </p>
                                            </div>
                                            <Select
                                                value={order.status}
                                                onValueChange={(value) => handleStatusUpdate(order.id!, value as Order['status'])}
                                            >
                                                <SelectTrigger className="w-[140px]">
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="pending">Pending</SelectItem>
                                                    <SelectItem value="processing">Processing</SelectItem>
                                                    <SelectItem value="shipped">Shipped</SelectItem>
                                                    <SelectItem value="delivered">Delivered</SelectItem>
                                                    <SelectItem value="cancelled">Cancelled</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>

                                    {/* Customer Details */}
                                    <div className="grid md:grid-cols-2 gap-4 pt-4 border-t border-border">
                                        <div>
                                            <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                                                <User className="w-4 h-4" />
                                                Customer Details
                                            </h4>
                                            <div className="text-sm text-muted-foreground space-y-1">
                                                <p className="font-medium text-foreground">{order.shippingAddress.fullName}</p>
                                                <p className="flex items-center gap-2">
                                                    <Mail className="w-3 h-3" />
                                                    {order.userEmail}
                                                </p>
                                                <p className="flex items-center gap-2">
                                                    <Phone className="w-3 h-3" />
                                                    {order.shippingAddress.mobile}
                                                </p>
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                                                <MapPin className="w-4 h-4" />
                                                Shipping Address
                                            </h4>
                                            <div className="text-sm text-muted-foreground space-y-1">
                                                <p>{order.shippingAddress.address}</p>
                                                <p>
                                                    {order.shippingAddress.city}, {order.shippingAddress.state}
                                                </p>
                                                <p>PIN: {order.shippingAddress.pincode}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Order Items */}
                                    <div className="pt-4 border-t border-border">
                                        <h4 className="text-sm font-medium mb-3">Items ({order.items.length})</h4>
                                        <div className="space-y-2">
                                            {order.items.map((item, index) => (
                                                <div key={index} className="flex items-center gap-3 text-sm">
                                                    <div className="w-12 h-12 bg-muted rounded overflow-hidden flex-shrink-0">
                                                        <img
                                                            src={item.image}
                                                            alt={item.name}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    </div>
                                                    <div className="flex-1">
                                                        <p className="font-medium">{item.name}</p>
                                                        <p className="text-xs text-muted-foreground">
                                                            Qty: {item.quantity} {item.selectedSize && `• ${item.selectedSize}`}
                                                        </p>
                                                    </div>
                                                    <p className="font-serif">
                                                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};

export default AdminOrders;
