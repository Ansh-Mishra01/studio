import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { Category } from '@/lib/types';
import { ArrowRight } from 'lucide-react';

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link href={category.href} className="block group">
      <Card className="h-full transform transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1 bg-card hover:border-primary">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-2xl font-bold font-headline">{category.title}</CardTitle>
          <span className="text-4xl" role="img" aria-label={`${category.title} emoji`}>{category.emoji}</span>
        </CardHeader>
        <CardContent>
          <CardDescription className="text-sm text-muted-foreground group-hover:text-foreground/90 transition-colors">
            {category.description}
          </CardDescription>
          <div className="mt-4 text-sm font-medium text-accent group-hover:text-primary flex items-center">
            Explore {category.title.toLowerCase()}
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
