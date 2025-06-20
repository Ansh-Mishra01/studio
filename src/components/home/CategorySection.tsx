import CategoryCard from './CategoryCard';
import { categoriesData } from '@/data/portfolio-data';

export default function CategorySection() {
  return (
    <section id="categories" className="py-16 md:py-24 bg-secondary/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">
            Explore the Menu <span role="img" aria-label="Menu book emoji">📖</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Each section is a carefully crafted dish, showcasing different flavors of my work and experience.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {categoriesData.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
