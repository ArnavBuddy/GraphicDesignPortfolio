import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import designerPhoto from "@/assets/designer-photo.jpg";

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".animate-on-scroll").forEach((el, index) => {
              setTimeout(() => {
                el.classList.add("animate-fade-in-up");
              }, index * 200);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToDesigns = () => {
    const element = document.getElementById("designs");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20"
    >
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="space-y-6 text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight animate-on-scroll">
              Crafting Visual{" "}
              <span className="gradient-text">Stories</span> That Inspire
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl animate-on-scroll">
              I'm a passionate graphic designer specializing in festive posts, event posters, 
              ID card designs, logos, and brand identity. Let's bring your vision to life with 
              creative excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start animate-on-scroll">
              <Button onClick={scrollToDesigns} size="lg" className="gradient-bg text-lg">
                View My Work
              </Button>
              <Button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                variant="outline"
                size="lg"
                className="text-lg border-primary/50 hover:border-primary"
              >
                Get in Touch
              </Button>
            </div>
            <div className="flex justify-center md:justify-start mt-8 animate-on-scroll">
              <button
                onClick={scrollToDesigns}
                className="animate-bounce text-primary hover:text-accent transition-colors"
                aria-label="Scroll to designs"
              >
                <ArrowDown size={32} />
              </button>
            </div>
          </div>
          <div className="flex justify-center md:justify-end animate-on-scroll">
            <div className="relative">
              <div className="absolute -inset-4 gradient-bg rounded-full blur-2xl opacity-30"></div>
              <img
                src={designerPhoto}
                alt="Graphic Designer"
                className="relative rounded-full w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 object-cover border-4 border-primary/20 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
