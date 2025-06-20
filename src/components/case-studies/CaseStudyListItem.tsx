import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { CaseStudy } from '@/lib/types';
import { ArrowRight, Tag } from 'lucide-react';

interface CaseStudyListItemProps {
  caseStudy: CaseStudy;
}

export default function CaseStudyListItem({ caseStudy }: CaseStudyListItemProps) {
  return (
    <Card className="flex flex-col md:flex-row overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 h-full group">
      <div className="md:w-1/3 relative h-48 md:h-auto">
        <Image
          src={caseStudy.imageUrls[0]}
          alt={caseStudy.title}
          layout="fill"
          objectFit="cover"
          className="transition-transform duration-500 group-hover:scale-105"
          data-ai-hint={caseStudy.dataAiHints ? caseStudy.dataAiHints[0] : 'project detail'}
        />
      </div>
      <div className="md:w-2/3 flex flex-col p-6">
        <CardHeader className="p-0 mb-3">
          <CardTitle className="font-headline text-2xl mb-1">{caseStudy.title}</CardTitle>
          {caseStudy.category && (
            <div className="flex items-center text-xs text-primary font-medium">
              <Tag className="h-3 w-3 mr-1" />
              {caseStudy.category} {caseStudy.duration && `• ${caseStudy.duration}`}
            </div>
          )}
        </CardHeader>
        <CardContent className="p-0 flex-grow mb-4">
          <CardDescription className="text-sm line-clamp-3 group-hover:text-foreground/90 transition-colors">
            {caseStudy.hook}
          </CardDescription>
           <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{caseStudy.problem}</p>
        </CardContent>
        <CardFooter className="p-0">
          <Button asChild variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground group-hover:bg-primary transition-colors">
            <Link href={`/case-studies/${caseStudy.slug}`}>
              Read Full Case Study <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </CardFooter>
      </div>
    </Card>
  );
}
