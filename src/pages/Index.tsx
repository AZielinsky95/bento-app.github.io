import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import LatestGuides from "@/components/LatestGuides";

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <Features />
      <LatestGuides />
      <Footer />
    </div>
  );
};

export default Index;
