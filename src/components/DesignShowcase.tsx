import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import festive1 from "@/assets/festive-1.jpg";
import festive2 from "@/assets/festive-2.jpg";
import idcard1 from "@/assets/idcard-1.jpg";
import idcard2 from "@/assets/idcard-2.jpg";
import logo1 from "@/assets/logo-1.jpg";
import logo2 from "@/assets/logo-2.jpg";
import poster1 from "@/assets/poster-1.jpg";
import poster2 from "@/assets/poster-2.jpg";
import teamPost1 from "@/assets/team-post-1.jpg";

import certificate1 from "@/assets/certificate-1.jpg";
import certificate2 from "@/assets/certificate-2.jpg";
import certificate3 from "@/assets/certificate-3.jpg";
import certificateBronze from "@/assets/certificate-bronze.jpg";
import certificateGold from "@/assets/certificate-gold.jpg";
import certificateSilver from "@/assets/certificate-silver.jpg";

import banner1 from "@/assets/banner-1.jpg";
import banner2 from "@/assets/banner-2.jpg";

import menu1 from "@/assets/menu-1.jpg";
import menu2 from "@/assets/menu-2.jpg";

interface Design {
  id: number;
  title: string;
  category: string;
  image: string;
}

const designs: Design[] = [
  {
    id: 1,
    title: "Diwali Festival Post",
    category: "Festive Posts",
    image: festive1,
  },
  {
    id: 2,
    title: "Holi Festival Post",
    category: "Festive Posts",
    image: festive2,
  },
  { id: 3, title: "Club ID Card", category: "ID Cards", image: idcard1 },
  { id: 4, title: "Coorporate ID Card", category: "ID Cards", image: idcard2 },
  { id: 5, title: "Agency Logo", category: "Logos", image: logo1 },
  { id: 6, title: "Personal Logo", category: "Logos", image: logo2 },
  {
    id: 7,
    title: "Technical Event Poster",
    category: "Event Posters",
    image: poster1,
  },
  {
    id: 8,
    title: "Non Technical Event Poster",
    category: "Event Posters",
    image: poster2,
  },
  {
    id: 9,
    title: "Team Introduction",
    category: "Team Posts",
    image: teamPost1,
  },
  {
    id: 10,
    title: "Certificate 1",
    category: "Certificates",
    image: certificate1,
  },
  {
    id: 11,
    title: "Certificate 2",
    category: "Certificates",
    image: certificate2,
  },
  {
    id: 12,
    title: "Certificate 3",
    category: "Certificates",
    image: certificate3,
  },
  {
    id: 13,
    title: "Certificate Gold",
    category: "Certificates",
    image: certificateGold,
  },
  {
    id: 14,
    title: "Certificate Silver",
    category: "Certificates",
    image: certificateSilver,
  },
  {
    id: 15,
    title: "Certificate Bronze",
    category: "Certificates",
    image: certificateBronze,
  },
  { id: 16, title: "Tree Plantation", category: "Banners", image: banner1 },
  { id: 17, title: "Blood Donation", category: "Banners", image: banner2 },
  { id: 18, title: "Menu 1", category: "Menus", image: menu1 },
  { id: 19, title: "Menu 2", category: "Menus", image: menu2 },
];

const categories = [
  "All",
  "Festive Posts",
  "ID Cards",
  "Logos",
  "Event Posters",
  "Team Posts",
  "Certificates",
  "Banners",
  "Menus",
];

const DesignShowcase = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const filteredDesigns =
    activeCategory === "All"
      ? designs
      : designs.filter((design) => design.category === activeCategory);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target
              .querySelectorAll(".animate-on-scroll")
              .forEach((el, index) => {
                setTimeout(() => {
                  el.classList.add("animate-fade-in-up");
                }, index * 100);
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

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredDesigns.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + filteredDesigns.length) % filteredDesigns.length
    );
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setCurrentIndex(0);
  };

  return (
    <section
      id="designs"
      ref={sectionRef}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30"
    >
      <div className="container mx-auto">
        <div className="text-center mb-12 animate-on-scroll">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            My <span className="gradient-text">Design Portfolio</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore my diverse range of creative work across different
            categories
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-on-scroll">
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => handleCategoryChange(category)}
              variant={activeCategory === category ? "default" : "outline"}
              className={
                activeCategory === category
                  ? "gradient-bg"
                  : "border-primary/30 hover:border-primary"
              }
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Carousel */}
        <div className="relative max-w-5xl mx-auto animate-on-scroll">
          <div className="overflow-hidden rounded-xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {filteredDesigns.map((design) => (
                <div key={design.id} className="min-w-full px-2">
                  <Card className="bg-card border-border overflow-hidden group">
                    <div className="relative aspect-video overflow-hidden bg-muted/20">
                      <img
                        src={design.image}
                        alt={design.title}
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                        <div className="p-6">
                          <h3 className="text-xl font-bold text-foreground mb-1">
                            {design.title}
                          </h3>
                          <p className="text-primary">{design.category}</p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          {filteredDesigns.length > 1 && (
            <>
              <Button
                onClick={prevSlide}
                size="icon"
                variant="outline"
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-card/80 backdrop-blur border-primary/30 hover:border-primary"
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
              <Button
                onClick={nextSlide}
                size="icon"
                variant="outline"
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-card/80 backdrop-blur border-primary/30 hover:border-primary"
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
            </>
          )}

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {filteredDesigns.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-8 gradient-bg"
                    : "w-2 bg-muted hover:bg-muted-foreground"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesignShowcase;
