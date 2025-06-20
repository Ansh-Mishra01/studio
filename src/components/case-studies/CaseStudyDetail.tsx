import Image from 'next/image';
import type { CaseStudy } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Users, Settings, Target, Zap, BookOpen } from 'lucide-react';

interface CaseStudyDetailProps {
  caseStudy: CaseStudy;
}

const SectionCard: React.FC<{title: string, icon: React.ElementType, children: React.ReactNode}> = ({ title, icon: Icon, children }) => (
  <Card className="shadow-md hover:shadow-lg transition-shadow duration-300 bg-card">
    <CardHeader className="pb-3">
      <CardTitle className="font-headline text-xl flex items-center">
        <Icon className="h-6 w-6 mr-3 text-primary" />
        {title}
      </CardTitle>
    </CardHeader>
    <CardContent className="text-foreground/90">
      {children}
    </CardContent>
  </Card>
);


export default function CaseStudyDetail({ caseStudy }: CaseStudyDetailProps) {
  return (
    <article className="max-w-4xl mx-auto py-8 md:py-12 px-4">
      <header className="mb-10 text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-3">{caseStudy.title}</h1>
        <p className="text-lg md:text-xl text-muted-foreground italic">&quot;{caseStudy.hook}&quot;</p>
        {caseStudy.category && caseStudy.duration && (
           <p className="text-sm text-primary mt-2 font-medium">{caseStudy.category} &bull; {caseStudy.duration}</p>
        )}
      </header>

      <div className="space-y-10">
        <SectionCard title="The Problem Slice 🧐" icon={Target}>
          <p>{caseStudy.problem}</p>
        </SectionCard>

        <SectionCard title="My Secret Sauce (What I Did) 🧑‍🍳" icon={Users}>
          <p className="font-semibold mb-2">My Role: {caseStudy.myRole}</p>
          <p>{caseStudy.solution}</p>
        </SectionCard>

        <SectionCard title="Kitchen Tools 🛠️" icon={Settings}>
          <div className="flex flex-wrap gap-2">
            {caseStudy.toolsUsed.map(tool => (
              <Badge key={tool} variant="secondary" className="text-sm px-3 py-1 bg-primary/10 text-primary border-primary/30">{tool}</Badge>
            ))}
          </div>
        </SectionCard>
        
        {caseStudy.imageUrls.length > 0 && (
          <section>
            <h2 className="font-headline text-2xl font-semibold mb-6 text-center">Food Pics (Screenshots) 📸</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {caseStudy.imageUrls.map((url, index) => (
                <div key={index} className="relative aspect-video rounded-lg overflow-hidden shadow-lg border border-border">
                  <Image 
                    src={url} 
                    alt={`${caseStudy.title} screenshot ${index + 1}`} 
                    layout="fill" 
                    objectFit="cover"
                    className="hover:scale-105 transition-transform duration-300"
                    data-ai-hint={caseStudy.dataAiHints ? caseStudy.dataAiHints[index % caseStudy.dataAiHints.length] : 'interface design'}
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        <SectionCard title="The Delicious Outcomes 🏆" icon={Zap}>
          <p>{caseStudy.outcomes}</p>
        </SectionCard>

        <SectionCard title="Food for Thought (Learnings) 🧠" icon={BookOpen}>
          <p>{caseStudy.learnings}</p>
        </SectionCard>

        {caseStudy.review && (
          <Card className="bg-primary/5 border-primary/20 shadow-md">
            <CardHeader className="pb-3">
                <CardTitle className="font-headline text-xl flex items-center">
                    <CheckCircle className="h-6 w-6 mr-3 text-green-500" />
                    Would I Eat This Challenge Again?
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="italic text-foreground/80">{caseStudy.review}</p>
            </CardContent>
          </Card>
        )}
      </div>
    </article>
  );
}
