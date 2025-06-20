import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowDown, Star } from 'lucide-react';

export default function HeroSection() {
  return (
    <div className="relative py-20 md:py-32 text-center bg-gradient-to-br from-background via-secondary/30 to-background overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        {/* Placeholder for a subtle background pattern or image if desired */}
        {/* Example: <Image src="/path-to-subtle-pattern.svg" layout="fill" objectFit="cover" alt="Background pattern" /> */}
      </div>
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
          <span className="block">Serving <span className="text-primary">Spicy</span> Case Studies,</span>
          <span className="block"><span className="text-primary">Crunchy</span> Skills, and a Dash of <span className="text-primary">Strategy</span>.</span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-foreground/80 mb-10">
          Scroll to place your order, or explore the daily specials from my kitchen of ideas! 🍽️
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
          <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg transform hover:scale-105 transition-transform duration-150 ease-in-out">
            <Link href="/#categories">
              <ArrowDown className="mr-2 h-5 w-5 animate-bounce" /> View Full Menu (My Work)
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild className="shadow-lg border-primary text-primary hover:bg-primary/10 hover:text-primary transform hover:scale-105 transition-transform duration-150 ease-in-out">
            <Link href="/#chefs-picks">
              <Star className="mr-2 h-5 w-5 text-yellow-400 fill-yellow-400" /> Chef&apos;s Special (Top Projects)
            </Link>
          </Button>
        </div>
      </div>
       {/* Fun decorative elements */}
       <div className="absolute top-10 left-10 text-4xl opacity-30 animate-pulse" role="img" aria-label="Fork and knife emoji">🍴</div>
       <div className="absolute bottom-10 right-10 text-4xl opacity-30 animate-pulse" role="img" aria-label="Spice emoji">🌶️</div>
    </div>
  );
}
