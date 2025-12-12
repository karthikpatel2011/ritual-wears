import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Terms = () => {
    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="pt-20 pb-16">
                <div className="container mx-auto px-6 max-w-4xl">
                    <h1 className="text-4xl sm:text-5xl font-serif mb-8">Terms & Conditions</h1>

                    <div className="prose prose-invert max-w-none space-y-6">
                        <section>
                            <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                Welcome to Ritual Wears. By accessing and using our website, you accept and agree to be bound by the terms and provisions of this agreement.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4">2. Use of Website</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                You may use our website for lawful purposes only. You must not use our website in any way that causes damage to the website or impairs its availability or accessibility.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4">3. Product Information</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                We strive to provide accurate product descriptions and images. However, we do not warrant that product descriptions, images, or other content is accurate, complete, reliable, current, or error-free.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4">4. Pricing</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                All prices are in Indian Rupees (INR) and are inclusive of applicable taxes. We reserve the right to change prices at any time without notice.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4">5. Orders and Payment</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                By placing an order, you are making an offer to purchase products. We reserve the right to accept or decline your order for any reason. Payment must be received before we dispatch your order.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4">6. Intellectual Property</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                All content on this website, including designs, logos, and text, is the property of Ritual Wears and is protected by copyright and trademark laws.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4">7. Limitation of Liability</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                Ritual Wears shall not be liable for any indirect, incidental, special, or consequential damages arising out of or in connection with your use of our website or products.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4">8. Contact Us</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                If you have any questions about these Terms & Conditions, please contact us at support@ritualwears.com
                            </p>
                        </section>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Terms;
