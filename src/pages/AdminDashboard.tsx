import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import ImageUpload from "@/components/ImageUpload";
import AdminOrders from "@/components/AdminOrders";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getProducts, addProduct, updateProduct, deleteProduct, signOut, getCurrentUser, Product } from "@/lib/storage";
import { Plus, Edit, Trash2, LogOut, Package, Image as ImageIcon, Loader2, ShoppingCart } from "lucide-react";
import { toast } from "sonner";

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [products, setProducts] = useState<Product[]>([]);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [activeTab, setActiveTab] = useState("products");
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        category: "tees" as Product["category"],
        tag: "",
        description: "",
        image: "",
        in_stock: true,
    });

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        const user = await getCurrentUser();
        if (!user) {
            navigate("/admin/login");
            return;
        }

        // Check if user is admin
        const { isUserAdmin } = await import("@/lib/storage");
        const isAdmin = await isUserAdmin(user.email || "");

        if (!isAdmin) {
            toast.error("Access denied. You are not authorized to access the admin panel.");
            await signOut();
            navigate("/");
            return;
        }

        loadProducts();
    };

    const loadProducts = async () => {
        setIsLoading(true);
        const data = await getProducts();
        setProducts(data);
        setIsLoading(false);
    };

    const handleLogout = async () => {
        await signOut();
        navigate("/");
        toast.success("Logged out successfully");
    };

    const openAddDialog = () => {
        setEditingProduct(null);
        setFormData({
            name: "",
            price: "",
            category: "tees",
            tag: "",
            description: "",
            image: "",
            in_stock: true,
        });
        setIsDialogOpen(true);
    };

    const openEditDialog = (product: Product) => {
        setEditingProduct(product);
        setFormData({
            name: product.name,
            price: product.price.toString(),
            category: product.category,
            tag: product.tag || "",
            description: product.description || "",
            image: product.image,
            in_stock: product.in_stock ?? true,
        });
        setIsDialogOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const productData = {
                name: formData.name,
                price: parseFloat(formData.price),
                category: formData.category,
                tag: formData.tag || "",
                description: formData.description || "",
                image: formData.image,
                in_stock: formData.in_stock,
            };

            if (editingProduct) {
                await updateProduct(editingProduct.id, productData);
                toast.success("Product updated successfully!");
            } else {
                await addProduct(productData);
                toast.success("Product added successfully!");
            }

            setIsDialogOpen(false);
            loadProducts();
        } catch (error: any) {
            console.error('Error saving product:', error);

            // Provide helpful error messages
            if (error.message?.includes('Missing or insufficient permissions')) {
                toast.error(
                    'Firebase not set up! Please:\n1. Create Firestore Database\n2. Set Security Rules\n3. Enable Authentication\n\nSee FIX_PERMISSIONS_ERROR.md for help!',
                    { duration: 8000 }
                );
            } else if (error.message?.includes('auth')) {
                toast.error('Please sign in to add products');
            } else {
                toast.error(error.message || "Failed to save product");
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id: string, name: string) => {
        if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
            const success = await deleteProduct(id);
            if (success) {
                toast.success("Product deleted successfully!");
                loadProducts();
            } else {
                toast.error("Failed to delete product");
            }
        }
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Package className="w-6 h-6 text-accent" />
                            <div>
                                <h1 className="text-xl font-serif">Admin Dashboard</h1>
                                <p className="text-xs text-muted-foreground">Ritual Wears Management</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <Button variant="outline" size="sm" onClick={() => navigate("/")}>
                                View Website
                            </Button>
                            <Button variant="ghost" size="sm" onClick={handleLogout}>
                                <LogOut className="w-4 h-4 mr-2" />
                                Logout
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-6 py-8">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                    <TabsList>
                        <TabsTrigger value="products" className="gap-2">
                            <Package className="w-4 h-4" />
                            Products
                        </TabsTrigger>
                        <TabsTrigger value="orders" className="gap-2">
                            <ShoppingCart className="w-4 h-4" />
                            Orders
                        </TabsTrigger>
                    </TabsList>

                    {/* Products Tab */}
                    <TabsContent value="products" className="space-y-6">
                        {/* Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            <Card>
                                <CardHeader className="pb-3">
                                    <CardDescription>Total Products</CardDescription>
                                    <CardTitle className="text-3xl">{products.length}</CardTitle>
                                </CardHeader>
                            </Card>
                            <Card>
                                <CardHeader className="pb-3">
                                    <CardDescription>In Stock</CardDescription>
                                    <CardTitle className="text-3xl">
                                        {products.filter((p) => p.in_stock).length}
                                    </CardTitle>
                                </CardHeader>
                            </Card>
                            <Card>
                                <CardHeader className="pb-3">
                                    <CardDescription>Categories</CardDescription>
                                    <CardTitle className="text-3xl">
                                        {new Set(products.map((p) => p.category)).size}
                                    </CardTitle>
                                </CardHeader>
                            </Card>
                            <Card>
                                <CardHeader className="pb-3">
                                    <CardDescription>Featured</CardDescription>
                                    <CardTitle className="text-3xl">
                                        {products.filter((p) => p.tag).length}
                                    </CardTitle>
                                </CardHeader>
                            </Card>
                        </div>

                        {/* Products Table */}
                        <Card>
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <CardTitle>Products</CardTitle>
                                        <CardDescription>Manage your product catalog</CardDescription>
                                    </div>
                                    <Button onClick={openAddDialog}>
                                        <Plus className="w-4 h-4 mr-2" />
                                        Add Product
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent>
                                {products.length === 0 ? (
                                    <div className="text-center py-12">
                                        <Package className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                                        <p className="text-muted-foreground mb-4">No products yet</p>
                                        <Button onClick={openAddDialog}>Add Your First Product</Button>
                                    </div>
                                ) : (
                                    <div className="overflow-x-auto">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Image</TableHead>
                                                    <TableHead>Name</TableHead>
                                                    <TableHead>Category</TableHead>
                                                    <TableHead>Price</TableHead>
                                                    <TableHead>Tag</TableHead>
                                                    <TableHead>Status</TableHead>
                                                    <TableHead className="text-right">Actions</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {products.map((product) => (
                                                    <TableRow key={product.id}>
                                                        <TableCell>
                                                            {product.image ? (
                                                                <img
                                                                    src={product.image}
                                                                    alt={product.name}
                                                                    className="w-12 h-12 object-cover rounded"
                                                                />
                                                            ) : (
                                                                <div className="w-12 h-12 bg-muted rounded flex items-center justify-center">
                                                                    <ImageIcon className="w-6 h-6 text-muted-foreground" />
                                                                </div>
                                                            )}
                                                        </TableCell>
                                                        <TableCell className="font-medium">{product.name}</TableCell>
                                                        <TableCell className="capitalize">{product.category}</TableCell>
                                                        <TableCell>₹{product.price.toLocaleString("en-IN")}</TableCell>
                                                        <TableCell>
                                                            {product.tag && (
                                                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-accent/10 text-accent">
                                                                    {product.tag}
                                                                </span>
                                                            )}
                                                        </TableCell>
                                                        <TableCell>
                                                            <span
                                                                className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${product.in_stock
                                                                    ? "bg-green-500/10 text-green-500"
                                                                    : "bg-red-500/10 text-red-500"
                                                                    }`}
                                                            >
                                                                {product.in_stock ? "In Stock" : "Out of Stock"}
                                                            </span>
                                                        </TableCell>
                                                        <TableCell className="text-right">
                                                            <div className="flex items-center justify-end gap-2">
                                                                <Button
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    onClick={() => openEditDialog(product)}
                                                                >
                                                                    <Edit className="w-4 h-4" />
                                                                </Button>
                                                                <Button
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    onClick={() => handleDelete(product.id, product.name)}
                                                                >
                                                                    <Trash2 className="w-4 h-4 text-destructive" />
                                                                </Button>
                                                            </div>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Orders Tab */}
                    <TabsContent value="orders">
                        <AdminOrders />
                    </TabsContent>
                </Tabs>
            </main>

            {/* Add/Edit Dialog */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>
                            {editingProduct ? "Edit Product" : "Add New Product"}
                        </DialogTitle>
                        <DialogDescription>
                            {editingProduct
                                ? "Update the product details below"
                                : "Fill in the details to add a new product"}
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <Label htmlFor="name">Product Name *</Label>
                                <Input
                                    id="name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="e.g., Trishul Oversized Tee"
                                    required
                                />
                            </div>

                            <div>
                                <Label htmlFor="price">Price (₹) *</Label>
                                <Input
                                    id="price"
                                    type="number"
                                    step="0.01"
                                    value={formData.price}
                                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                    placeholder="2499"
                                    required
                                />
                            </div>

                            <div>
                                <Label htmlFor="category">Category *</Label>
                                <Select
                                    value={formData.category}
                                    onValueChange={(value) =>
                                        setFormData({ ...formData, category: value as Product["category"] })
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="tees">Tees</SelectItem>
                                        <SelectItem value="hoodies">Hoodies</SelectItem>
                                        <SelectItem value="jackets">Jackets</SelectItem>
                                        <SelectItem value="oversized">Oversized</SelectItem>
                                        <SelectItem value="limited">Limited Edition</SelectItem>
                                        <SelectItem value="streetwear">Streetwear</SelectItem>
                                        <SelectItem value="accessories">Accessories</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <Label htmlFor="tag">Tag (Optional)</Label>
                                <Input
                                    id="tag"
                                    value={formData.tag}
                                    onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
                                    placeholder="e.g., New Drop, Limited"
                                />
                            </div>

                            <div>
                                <Label htmlFor="in_stock">Stock Status</Label>
                                <Select
                                    value={formData.in_stock ? "true" : "false"}
                                    onValueChange={(value) =>
                                        setFormData({ ...formData, in_stock: value === "true" })
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="true">In Stock</SelectItem>
                                        <SelectItem value="false">Out of Stock</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="col-span-2">
                                <ImageUpload
                                    value={formData.image}
                                    onChange={(url) => setFormData({ ...formData, image: url })}
                                    label="Product Image *"
                                />
                            </div>

                            <div className="col-span-2">
                                <Label htmlFor="description">Description (Optional)</Label>
                                <Textarea
                                    id="description"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    placeholder="Product description..."
                                    rows={3}
                                />
                            </div>
                        </div>

                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                                Cancel
                            </Button>
                            <Button type="submit">
                                {editingProduct ? "Update Product" : "Add Product"}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div >
    );
};

export default AdminDashboard;
