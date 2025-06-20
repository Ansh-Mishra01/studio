import Link from 'next/link';
import { Linkedin, Mail, FileText, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';

export default function Footer() {
  return (
    <footer id="contact" className="bg-secondary/50 text-secondary-foreground py-12 mt-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          
          <div className="md:col-span-1 space-y-4">
            <h3 className="text-2xl font-headline font-semibold text-primary">SkillDigger</h3>
            <p className="text-sm">
              Exploring the delicious intersection of product, design, and technology.
            </p>
            <div className="flex space-x-3 pt-2">
              <Button variant="outline" size="icon" asChild className="hover:bg-accent/20 hover:border-accent">
                <Link href="https://linkedin.com" target="_blank" aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="icon" asChild className="hover:bg-accent/20 hover:border-accent">
                <Link href="mailto:example@example.com" aria-label="Email">
                  <Mail className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="icon" asChild className="hover:bg-accent/20 hover:border-accent">
                <Link href="/resume.pdf" target="_blank" aria-label="Resume">
                  <FileText className="h-5 w-5" />
                </Link>
              </Button>
               <Button variant="outline" size="icon" asChild className="hover:bg-accent/20 hover:border-accent">
                <Link href="https://github.com" target="_blank" aria-label="GitHub">
                  <Github className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xl font-headline font-semibold">Book a table (or a call) 📅</h4>
            <form className="space-y-4 ng-untouched ng-pristine ng-valid">
              <div>
                <Input type="text" placeholder="Your Name" className="bg-background focus-visible:ring-accent" aria-label="Your Name"/>
              </div>
              <div>
                <Input type="email" placeholder="Your Email" className="bg-background focus-visible:ring-accent" aria-label="Your Email"/>
              </div>
              <div>
                <Textarea placeholder="Your Message" rows={3} className="bg-background focus-visible:ring-accent" aria-label="Your Message"/>
              </div>
              <Button type="submit" variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground w-full md:w-auto">
                Send Message 📤
              </Button>
            </form>
          </div>
        </div>
        
        <Separator className="my-8 bg-border/60" />

        <div className="text-center text-sm text-muted-foreground">
          <p>Coded with ☕. Designed with 🍵. Built in Bhopal.</p>
          <p>&copy; {new Date().getFullYear()} SkillDigger by Bade Bhai Ji. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
