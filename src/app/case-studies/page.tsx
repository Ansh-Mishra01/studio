import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CaseStudyListItem from '@/components/case-studies/CaseStudyListItem';
import { caseStudiesData } from '@/data/portfolio-data';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

export default function CaseStudiesPage() {
  // Add filtering/search state and logic here if needed in the future
  const allCaseStudies = caseStudiesData;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow py-12 md:py-16 bg-secondary/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-10 md:mb-12">
            <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4">
              Case Studies <span role="img" aria-label="Brain emoji">🧠</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Dive into detailed accounts of my problem-solving processes and design journeys. Each study is a unique recipe for success!
            </p>
          </div>
          
          {/* Search/Filter bar - Future enhancement
          <div className="mb-8 max-w-lg mx-auto">
            <div className="relative">
              <Input
                type="search"
                placeholder="Search case studies (e.g., UX, mobile, AI)..."
                className="pl-10 text-base bg-card focus-visible:ring-accent"
                aria-label="Search case studies"
              />
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            </div>
          </div>
          */}

          {allCaseStudies.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:gap-10">
              {allCaseStudies.map((caseStudy) => (
                <CaseStudyListItem key={caseStudy.slug} caseStudy={caseStudy} />
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground text-lg">No case studies found. Check back soon for new recipes!</p>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
