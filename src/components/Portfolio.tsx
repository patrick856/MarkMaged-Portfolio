import { useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Import portfolio images
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";
import portfolio4 from "@/assets/portfolio-4.jpg";
import portfolio5 from "@/assets/portfolio-5.jpg";
import portfolio6 from "@/assets/portfolio-6.jpg";
import portfolio7 from "@/assets/portfolio-7.jpg";
import portfolio8 from "@/assets/portfolio-8.jpg";
import portfolio9 from "@/assets/portfolio-9.jpg";
import portfolio10 from "@/assets/portfolio-10.jpg";

interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "See No Evil - Artistic Direction",
    category: "studio shots",
    image: portfolio1,
    description: "Bold artistic statement merging sculpture and streetwear aesthetics",
  },
  {
    id: 2,
    title: "Fashion Editorial Styling",
    category: "studio shots",
    image: portfolio2,
    description: "Contemporary fashion photography with urban edge",
  },
  {
    id: 3,
    title: "Spotlight Series",
    category: "Product Visualization",
    image: portfolio3,
    description: "Dramatic product photography with cinematic lighting",
  },
  {
    id: 4,
    title: "Believe Collection",
    category: "Branding",
    image: portfolio4,
    description: "Minimalist apparel design with powerful messaging",
  },
  {
    id: 5,
    title: "Global Vision Hoodie",
    category: "studio shots",
    image: portfolio5,
    description: "Conceptual design featuring world symbolism",
  },
  {
    id: 6,
    title: "Nature Meets Fashion",
    category: "AI-Generated",
    image: portfolio6,
    description: "Harmonious blend of outdoor lifestyle and apparel",
  },
  {
    id: 7,
    title: "Athletic Footwear Design",
    category: "Product Visualization",
    image: portfolio7,
    description: "Modern sneaker design with natural framing",
  },
  {
    id: 8,
    title: "Dynamic Splash Series",
    category: "AI-Generated",
    image: portfolio8,
    description: "High-energy product photography with liquid effects",
  },
  {
    id: 9,
    title: "Desert Aesthetic",
    category: "Product Visualization",
    image: portfolio9,
    description: "Minimalist product shot in natural environment",
  },
  {
    id: 10,
    title: "Sunset Collection",
    category: "Logo Animation",
    image: portfolio10,
    description: "Dramatic gradient backdrop for premium products",
  },
];

const categories = ["All", "studio shots", "Product Visualization", "Branding", "AI-Generated", "Logo Animation"];

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredItems =
    selectedCategory === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory);

  return (
    <section id="portfolio" className="py-24 px-6 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-gold/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/20 rounded-full blur-[128px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16 space-y-4 animate-fade-in-up">
          <h2 className="text-5xl md:text-7xl font-bold">
            <span className="text-gradient">Portfolio</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Showcasing creative excellence across multimedia production
          </p>
        </div>

        {/* Category Filter */}
        <Tabs defaultValue="All" className="mb-12" onValueChange={setSelectedCategory}>
          <TabsList className="flex flex-wrap justify-center gap-2 bg-card/50 backdrop-blur-sm p-2 rounded-2xl border border-border/30">
            {categories.map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold data-[state=active]:to-gold-dark data-[state=active]:text-background px-6 py-2 rounded-xl transition-all duration-300"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsContent value={selectedCategory} className="mt-12">
            {/* Portfolio Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItems.map((item, index) => (
                <Dialog key={item.id}>
                  <DialogTrigger asChild>
                    <div
                      className="group relative aspect-square overflow-hidden rounded-2xl cursor-pointer cinematic-border hover-lift"
                      style={{
                        animationDelay: `${index * 100}ms`,
                      }}
                    >
                      {/* Image */}
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                        <span className="text-gold text-sm font-semibold mb-2">
                          {item.category}
                        </span>
                        <h3 className="text-xl font-bold text-foreground mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {item.description}
                        </p>
                      </div>

                      {/* Hover glow effect */}
                      <div className="absolute inset-0 border-2 border-gold/0 group-hover:border-gold/50 transition-colors duration-300 rounded-2xl pointer-events-none" />
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl p-0 border-gold/30 bg-card/95 backdrop-blur-xl">
                    <div className="relative">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-auto rounded-lg"
                      />
                      <div className="p-8">
                        <span className="text-gold text-sm font-semibold">
                          {item.category}
                        </span>
                        <h3 className="text-3xl font-bold mt-2 mb-4">{item.title}</h3>
                        <p className="text-muted-foreground text-lg">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default Portfolio;
