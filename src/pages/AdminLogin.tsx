import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { signInWithEmail, signUpWithEmail } from "@/lib/storage";
import { Eye, EyeOff, Lock } from "lucide-react";
import { toast } from "sonner";

const AdminLogin = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSignIn = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        const { user, error } = await signInWithEmail(email, password);

        if (error) {
            toast.error(error);
            setIsLoading(false);
            return;
        }

        if (user) {
            // Check if user is admin
            const { isUserAdmin } = await import("@/lib/storage");
            const isAdmin = await isUserAdmin(user.email || "");

            if (!isAdmin) {
                toast.error("Access denied. You are not authorized to access the admin panel.");
                // Sign out the user
                const { signOut } = await import("@/lib/storage");
                await signOut();
                setIsLoading(false);
                return;
            }

            toast.success("Signed in successfully!");
            navigate("/admin/dashboard");
        }

        setIsLoading(false);
    };

    const handleSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        const { user, error } = await signUpWithEmail(email, password);

        if (error) {
            toast.error(error);
            setIsLoading(false);
            return;
        }

        if (user) {
            toast.success("Account created! Please check your email to verify.");
            // Auto sign in after signup
            setTimeout(() => {
                navigate("/admin/dashboard");
            }, 1500);
        }

        setIsLoading(false);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-6">
            <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/10" />

            <Card className="w-full max-w-md relative z-10 border-border/50">
                <CardHeader className="space-y-4 text-center">
                    <div className="mx-auto w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center">
                        <Lock className="w-8 h-8 text-accent" />
                    </div>
                    <div>
                        <CardTitle className="text-2xl font-serif">Admin Access</CardTitle>
                        <CardDescription className="mt-2">
                            Sign in to access the admin panel
                        </CardDescription>
                    </div>
                </CardHeader>

                <CardContent>
                    <Tabs defaultValue="signin" className="w-full">
                        <TabsList className="grid w-full grid-cols-2 mb-6">
                            <TabsTrigger value="signin">Sign In</TabsTrigger>
                            <TabsTrigger value="signup">Sign Up</TabsTrigger>
                        </TabsList>

                        {/* Sign In Tab */}
                        <TabsContent value="signin">
                            <form onSubmit={handleSignIn} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="signin-email">Email</Label>
                                    <Input
                                        id="signin-email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="admin@ritualwears.com"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="signin-password">Password</Label>
                                    <div className="relative">
                                        <Input
                                            id="signin-password"
                                            type={showPassword ? "text" : "password"}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Enter your password"
                                            className="pr-10"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full"
                                    disabled={isLoading}
                                >
                                    {isLoading ? "Signing in..." : "Sign In"}
                                </Button>
                            </form>
                        </TabsContent>

                        {/* Sign Up Tab */}
                        <TabsContent value="signup">
                            <form onSubmit={handleSignUp} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="signup-email">Email</Label>
                                    <Input
                                        id="signup-email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="admin@ritualwears.com"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="signup-password">Password</Label>
                                    <div className="relative">
                                        <Input
                                            id="signup-password"
                                            type={showPassword ? "text" : "password"}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Create a password (min 6 characters)"
                                            className="pr-10"
                                            required
                                            minLength={6}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                    <p className="text-xs text-muted-foreground">
                                        Password must be at least 6 characters
                                    </p>
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full"
                                    disabled={isLoading}
                                >
                                    {isLoading ? "Creating account..." : "Create Account"}
                                </Button>
                            </form>
                        </TabsContent>
                    </Tabs>

                    <div className="pt-6 border-t border-border mt-6">
                        <p className="text-xs text-muted-foreground text-center">
                            <button
                                type="button"
                                onClick={() => navigate("/")}
                                className="text-accent hover:underline"
                            >
                                ← Back to website
                            </button>
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default AdminLogin;
