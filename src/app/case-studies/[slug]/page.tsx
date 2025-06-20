import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CaseStudyDetail from '@/components/case-studies/CaseStudyDetail';
import { caseStudiesData } from '@/data/portfolio-data';
import type { CaseStudy } from '@/lib/types';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface CaseStudyPageProps {
  params: { slug: string };
}

// Function to generate static paths if using SSG
export async function generateStaticParams() {
  return caseStudiesData.map((cs) => ({
    slug: cs.slug,
  }));
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = params;
  const caseStudy = caseStudiesData.find((cs) => cs.slug === slug);

  if (!caseStudy) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow flex flex-col items-center justify-center text-center py-12 px-4">
          <h1 className="text-4xl font-bold mb-4">Case Study Not Found <span role="img" aria-label="Sad face emoji">😥</span></h1>
          <p className="text-muted-foreground mb-6">Oops! We couldn't find the case study you're looking for.</p>
          <Button asChild>
            <Link href="/case-studies">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Case Studies
            </Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-secondary/10">
      <Header />
      <main className="flex-grow">
        <CaseStudyDetail caseStudy={caseStudy} />
        <div className="text-center my-12">
            <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary/10">
                <Link href="/case-studies">
                    <ArrowLeft className="mr-2 h-4 w-4" /> View All Case Studies
                </Link>
            </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
