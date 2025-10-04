import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DesignShowcase from "@/components/DesignShowcase";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <DesignShowcase />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
