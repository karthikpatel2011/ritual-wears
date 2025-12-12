import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, XCircle, Package, RefreshCw } from "lucide-react";

const Returns = () => {
    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="pt-20 pb-16">
                <div className="container mx-auto px-6 max-w-4xl">
                    <h1 className="text-4xl sm:text-5xl font-serif mb-4">Return & Exchange Policy</h1>
                    <p className="text-xl text-muted-foreground mb-12">
                        We want you to love your Ritual Wears. If you're not satisfied, we're here to help.
                    </p>

                    {/* 7 Day Return Policy Highlight */}
                    <Card className="mb-12 border-accent/50 bg-accent/5">
                        <CardContent className="p-8">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                                    <RefreshCw className="w-6 h-6 text-accent" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-semibold mb-2">7-Day Return & Exchange Policy</h2>
                                    <p className="text-muted-foreground leading-relaxed">
                                        You have <span className="text-accent font-semibold">7 days</span> from the date of delivery to return or exchange your item if you're not completely satisfied. Items must be unworn, unwashed, and in original condition with all tags attached.
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="prose prose-invert max-w-none space-y-8">
                        <section>
                            <h2 className="text-2xl font-semibold mb-4">Eligible for Return</h2>
                            <div className="space-y-3">
                                <div className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                    <p className="text-muted-foreground">Items returned within 7 days of delivery</p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                    <p className="text-muted-foreground">Unworn and unwashed products</p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                    <p className="text-muted-foreground">Original tags and packaging intact</p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                    <p className="text-muted-foreground">Defective or damaged items (any time)</p>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4">Not Eligible for Return</h2>
                            <div className="space-y-3">
                                <div className="flex items-start gap-3">
                                    <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                                    <p className="text-muted-foreground">Items returned after 7 days</p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                                    <p className="text-muted-foreground">Worn, washed, or altered items</p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                                    <p className="text-muted-foreground">Items without original tags</p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                                    <p className="text-muted-foreground">Sale or clearance items (unless defective)</p>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4">Damaged or Defective Items</h2>
                            <p className="text-muted-foreground leading-relaxed mb-4">
                                If you receive a damaged or defective item, we will gladly replace it or provide a full refund. Please contact us within 48 hours of delivery with:
                            </p>
                            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                                <li>Order number</li>
                                <li>Photos of the damaged/defective item</li>
                                <li>Description of the issue</li>
                            </ul>
                            <p className="text-muted-foreground leading-relaxed mt-4">
                                We will arrange for a free pickup and send you a replacement or process a full refund immediately.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4">How to Return</h2>
                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 text-accent font-semibold">
                                        1
                                    </div>
                                    <div>
                                        <h3 className="font-semibold mb-1">Contact Us</h3>
                                        <p className="text-muted-foreground">Email us at karthikpatel2011@gmail.com with your order number and reason for return/exchange.</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 text-accent font-semibold">
                                        2
                                    </div>
                                    <div>
                                        <h3 className="font-semibold mb-1">Get Approval</h3>
                                        <p className="text-muted-foreground">We'll review your request and send you return instructions within 24 hours.</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 text-accent font-semibold">
                                        3
                                    </div>
                                    <div>
                                        <h3 className="font-semibold mb-1">Ship the Item</h3>
                                        <p className="text-muted-foreground">Pack the item securely with all tags and ship it back to us using the provided address.</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 text-accent font-semibold">
                                        4
                                    </div>
                                    <div>
                                        <h3 className="font-semibold mb-1">Get Your Refund</h3>
                                        <p className="text-muted-foreground">Once we receive and inspect the item, we'll process your refund within 5-7 business days.</p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4">Exchanges</h2>
                            <p className="text-muted-foreground leading-relaxed mb-4">
                                We offer <span className="text-accent font-semibold">free exchanges within 7 days</span> of delivery! If you need a different size or color:
                            </p>
                            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                                <li>Contact us at karthikpatel2011@gmail.com</li>
                                <li>Mention your order number and desired size/color</li>
                                <li>We'll arrange free pickup and send the replacement</li>
                                <li>No need to wait for refund - direct exchange!</li>
                            </ul>
                            <p className="text-muted-foreground leading-relaxed mt-4">
                                Exchange processing takes 3-5 business days after we receive your item.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4">Refund Method</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                Refunds will be processed to your original payment method. Please allow 5-7 business days for the refund to reflect in your account.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4">Questions?</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                If you have any questions about our return or exchange policy, please contact us at karthikpatel2011@gmail.com or call +91 9391644524.
                            </p>
                        </section>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Returns;
