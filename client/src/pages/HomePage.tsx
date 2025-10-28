import { useLocation } from "wouter";
import { categories, menu } from "../data/menu";
import {
  SparklesIcon,
  CakeIcon,
  CubeIcon,
  BeakerIcon,
} from "@heroicons/react/24/outline";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Sabji: SparklesIcon,
  Roti: CubeIcon,
  Beverages: BeakerIcon,
  Desserts: CakeIcon,
};

export default function HomePage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-foreground mb-2">
            Our Menu
          </h2>
          <p className="text-muted-foreground text-sm md:text-base">
            Select a category to explore our delicious offerings
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pb-24">
          {categories.map((category) => {
            const Icon = categoryIcons[category] || SparklesIcon;
            const itemCount = menu[category].length;

            return (
              <button
                key={category}
                onClick={() => setLocation(`/category/${category}`)}
                className="group relative aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                data-testid={`category-${category.toLowerCase()}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/10 to-transparent backdrop-blur-md" />
                
                <div className="relative h-full flex flex-col items-center justify-center p-6 text-center">
                  <Icon className="h-12 w-12 md:h-16 md:w-16 text-primary mb-3 md:mb-4" />
                  
                  <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-1">
                    {category}
                  </h3>
                  
                  <span className="text-xs md:text-sm text-muted-foreground">
                    {itemCount} items
                  </span>
                </div>

                <div className="absolute top-2 right-2 bg-card/80 backdrop-blur-sm px-2 py-1 rounded-full">
                  <span className="text-xs font-medium text-card-foreground">
                    {itemCount}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
