import Link from 'next/link';
import { MapPin, Search, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { categoriesData } from '@/data/portfolio-data';

export default function Header() {
  const NavLinks = () => (
    <nav className="flex flex-col space-y-2 md:space-y-0 md:flex-row md:space-x-4 items-center">
      {categoriesData.map((category) => (
        <Button key={category.id} variant="ghost" asChild className="w-full md:w-auto justify-start md:justify-center hover:bg-primary/10">
          <Link href={category.href}>
            <span className="mr-2">{category.emoji}</span>
            {category.title}
          </Link>
        </Button>
      ))}
      <Button variant="ghost" asChild className="w-full md:w-auto justify-start md:justify-center hover:bg-primary/10">
        <Link href="/#contact">
          <span className="mr-2">📞</span>
          Contact
        </Link>
      </Button>
    </nav>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center space-x-2">
          <span role="img" aria-label="Chef emoji" className="text-3xl">🧑‍🍳</span>
          <span className="font-headline text-2xl font-bold text-primary">Hello, I’m Ansh.</span>
        </Link>

        <div className="hidden md:flex flex-col items-start ml-8">
          <div className="flex items-center text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 mr-1 text-accent" />
            <span>Currently Exploring: Design, Strategy, Innovation</span>
          </div>
          <div className="relative mt-1 w-full max-w-xs">
            <Input
              type="search"
              placeholder="What do you want to explore?"
              className="pl-8 text-sm bg-background focus-visible:ring-accent"
              aria-label="Search portfolio items"
            />
            <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          </div>
        </div>
        
        <div className="hidden md:flex space-x-2">
           {/* Placeholder for future actions like a theme toggle or login */}
        </div>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-background p-6">
              <div className="flex flex-col space-y-6">
                <Link href="/" className="flex items-center space-x-2">
                  <span role="img" aria-label="Chef emoji" className="text-2xl">🧑‍🍳</span>
                  <span className="font-headline text-xl font-bold text-primary">Hello, I’m Ansh.</span>
                </Link>
                <div className="relative w-full">
                  <Input
                    type="search"
                    placeholder="Search..."
                    className="pl-8 text-sm bg-background focus-visible:ring-accent"
                    aria-label="Search portfolio items"
                  />
                  <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                </div>
                <NavLinks />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
       {/* Desktop Navigation Links - Placed below for Zomato-like secondary nav bar feel */}
       <div className="hidden md:block border-t border-border/40">
        <div className="container mx-auto px-4 md:px-6 py-2 flex justify-center">
          <NavLinks />
        </div>
      </div>
    </header>
  );
}
