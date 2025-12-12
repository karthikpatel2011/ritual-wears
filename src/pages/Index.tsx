import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductsSection from "@/components/ProductsSection";
import BrandStory from "@/components/BrandStory";
import SymbolsStrip from "@/components/SymbolsStrip";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <ProductsSection />
        <BrandStory />
        <SymbolsStrip />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
