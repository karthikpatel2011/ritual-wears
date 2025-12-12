import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        setTimeout(() => {
            toast.success("Message sent successfully! We'll get back to you soon.");
            setFormData({ name: "", email: "", phone: "", message: "" });
            setIsSubmitting(false);
        }, 1000);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="pt-20">
                {/* Hero Section */}
                <section className="py-20 bg-gradient-to-br from-black via-zinc-900 to-black">
                    <div className="container mx-auto px-6 text-center">
                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4">
                            Get In Touch
                        </h1>
                        <p className="text-xl text-white/80 max-w-2xl mx-auto">
                            Have questions? We'd love to hear from you.
                        </p>
                    </div>
                </section>

                {/* Contact Section */}
                <section className="py-16">
                    <div className="container mx-auto px-6 max-w-6xl">
                        <div className="grid lg:grid-cols-2 gap-12">
                            {/* Contact Form */}
                            <div>
                                <h2 className="text-3xl font-serif mb-6">Send us a message</h2>
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Name *</label>
                                        <Input
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            placeholder="Your name"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">Email *</label>
                                        <Input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            placeholder="your@email.com"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">Phone</label>
                                        <Input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="+91 1234567890"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">Message *</label>
                                        <Textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows={6}
                                            placeholder="Tell us how we can help..."
                                        />
                                    </div>

                                    <Button
                                        type="submit"
                                        size="lg"
                                        disabled={isSubmitting}
                                        className="w-full gap-2"
                                    >
                                        {isSubmitting ? "Sending..." : "Send Message"}
                                        <Send className="w-4 h-4" />
                                    </Button>
                                </form>
                            </div>

                            {/* Contact Info */}
                            <div className="space-y-6">
                                <h2 className="text-3xl font-serif mb-6">Contact Information</h2>

                                <Card>
                                    <CardContent className="p-6 space-y-6">
                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                                                <Mail className="w-5 h-5 text-accent" />
                                            </div>
                                            <div>
                                                <div>
                                                    <h3 className="font-semibold mb-1">Email</h3>
                                                    <p className="text-muted-foreground">karthikpatel2011@gmail.com</p>
                                                    <p className="text-muted-foreground">Orders & Support</p>
                                                </div>                      </div>
                                        </div>

                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                                                <Phone className="w-5 h-5 text-accent" />
                                            </div>
                                            <div>
                                                <div>
                                                    <h3 className="font-semibold mb-1">Phone</h3>
                                                    <p className="text-muted-foreground">+91 9391644524</p>
                                                    <p className="text-sm text-muted-foreground">Mon-Sat, 10AM-7PM IST</p>
                                                </div>                      </div>
                                        </div>

                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                                                <MapPin className="w-5 h-5 text-accent" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold mb-1">Address</h3>
                                                <p className="text-muted-foreground">
                                                    Ritual Wears HQ<br />
                                                    Mumbai, Maharashtra<br />
                                                    India
                                                </p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Business Hours */}
                                <Card>
                                    <CardContent className="p-6">
                                        <h3 className="font-semibold mb-4">Business Hours</h3>
                                        <div className="space-y-2 text-sm">
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Monday - Friday</span>
                                                <span>10:00 AM - 7:00 PM</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Saturday</span>
                                                <span>10:00 AM - 6:00 PM</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Sunday</span>
                                                <span className="text-accent">Closed</span>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default Contact;
