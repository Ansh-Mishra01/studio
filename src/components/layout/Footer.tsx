
import Link from 'next/link';
import { Linkedin, Mail, FileText, Github, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export default function Footer() {
  const resumeUrl = "https://drive.google.com/file/d/11vLBoqCwmT3iWzpZ8jCv6pjX-Jv6X2_9/view?usp=drivesdk";
  const linkedInUrl = "https://www.linkedin.com/in/ansh-mishra-021470367?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app";
  const email = "anshmishra942444@gmail.com";
  const phoneNumber = "+916261330838";
  const displayPhoneNumber = "+91-6261330838";

  return (
    <footer id="contact" className="bg-secondary/50 text-secondary-foreground py-12 mt-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          
          <div className="md:col-span-1 space-y-4">
            <h3 className="text-2xl font-headline font-semibold text-primary">Thanks for visiting</h3>
            <p className="text-sm">
              Exploring the delicious intersection of product, design, and technology.
            </p>
            <div className="flex space-x-3 pt-2">
               <Button variant="outline" size="icon" asChild className="hover:bg-accent/20 hover:border-accent">
                <Link href="https://github.com" target="_blank" aria-label="GitHub">
                  <Github className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="md:col-span-2 space-y-6">
            <h4 className="text-xl font-headline font-semibold">Connect with Me 🤝</h4>
            <div className="space-y-3">
              <Button asChild variant="outline" className="w-full justify-start text-left hover:bg-accent/20 hover:border-accent text-foreground">
                <Link href={resumeUrl} target="_blank" rel="noopener noreferrer">
                  <FileText className="mr-2 h-5 w-5 text-primary" />
                  Download Resume
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full justify-start text-left hover:bg-accent/20 hover:border-accent text-foreground">
                <Link href={linkedInUrl} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="mr-2 h-5 w-5 text-primary" />
                  Let’s connect on LinkedIn
                </Link>
              </Button>
              <div className="space-y-1">
                <Button asChild variant="outline" className="w-full justify-start text-left hover:bg-accent/20 hover:border-accent text-foreground">
                  <Link href={`mailto:${email}`}>
                    <Mail className="mr-2 h-5 w-5 text-primary" />
                    Email Me
                  </Link>
                </Button>
                <p className="text-sm text-muted-foreground pl-2"> {email}</p>
              </div>
              <div className="space-y-1">
                <Button asChild variant="outline" className="w-full justify-start text-left hover:bg-accent/20 hover:border-accent text-foreground">
                  <Link href={`tel:${phoneNumber}`}>
                    <Phone className="mr-2 h-5 w-5 text-primary" />
                    Call Me
                  </Link>
                </Button>
                <p className="text-sm text-muted-foreground pl-2">{displayPhoneNumber}</p>
              </div>
            </div>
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
