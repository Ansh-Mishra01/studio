import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { caseStudiesData, timelineEventsData, testimonialsData } from '@/data/portfolio-data';
import { Star, MessageSquare, Briefcase, GraduationCap, Lightbulb, Zap, Users, ChevronRight, CheckCircle } from 'lucide-react';
import type { CaseStudy } from '@/lib/types';

const FeaturedCaseStudyCard = ({ caseStudy }: { caseStudy: CaseStudy }) => (
  <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
    <div className="relative h-48 w-full">
      <Image
        src={caseStudy.imageUrls[0]}
        alt={caseStudy.title}
        layout="fill"
        objectFit="cover"
        data-ai-hint={caseStudy.dataAiHints ? caseStudy.dataAiHints[0] : 'project image'}
      />
    </div>
    <CardHeader>
      <CardTitle className="font-headline text-xl">{caseStudy.title}</CardTitle>
      <CardDescription className="text-sm line-clamp-2">{caseStudy.hook}</CardDescription>
    </CardHeader>
    <CardContent className="flex-grow flex flex-col justify-between">
      <div>
        <p className="text-xs text-muted-foreground mb-1">My Role: {caseStudy.myRole}</p>
        {caseStudy.duration && <p className="text-xs text-muted-foreground">Duration: {caseStudy.duration}</p>}
      </div>
      <Button asChild variant="link" className="mt-4 p-0 h-auto text-accent self-start hover:text-primary">
        <Link href={`/case-studies/${caseStudy.slug}`}>
          View Full Recipe <ChevronRight className="h-4 w-4 ml-1" />
        </Link>
      </Button>
    </CardContent>
  </Card>
);

const TestimonialCard = ({ testimonial }: { testimonial: typeof testimonialsData[0] }) => (
  <Card className="bg-card/50 shadow-md">
    <CardContent className="pt-6">
      <MessageSquare className="h-8 w-8 text-primary mb-4" />
      <p className="italic text-foreground/90">&quot;{testimonial.quote}&quot;</p>
      <p className="mt-4 font-semibold text-right">- {testimonial.author}, <span className="text-muted-foreground">{testimonial.role}</span></p>
    </CardContent>
  </Card>
);

export default function ChefPicksSection() {
  const featuredStudies = caseStudiesData.filter(cs => cs.featured).slice(0, 3);

  return (
    <section id="chefs-picks" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">
            Chef&apos;s Specials <Star className="inline-block h-8 w-8 text-yellow-400 fill-yellow-400" />
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A taste of my finest work, seasoned with experience and glowing reviews.
          </p>
        </div>

        {/* Featured Case Studies */}
        {featuredStudies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
            {featuredStudies.map(study => (
              <FeaturedCaseStudyCard key={study.slug} caseStudy={study} />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground mb-16">No featured case studies at the moment. Explore all case studies above!</p>
        )}
        
        {(testimonialsData.length > 0 || timelineEventsData.length > 0) && <Separator className="my-12 md:my-16" />}


        {/* Testimonials */}
        {testimonialsData.length > 0 && (
          <div className="mb-16">
            <h3 className="text-2xl md:text-3xl font-headline font-semibold text-center mb-8">
              What Co-Chefs Say <span role="img" aria-label="Speech bubble emoji">💬</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {testimonialsData.slice(0,3).map(testimonial => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          </div>
        )}
        
        {testimonialsData.length > 0 && timelineEventsData.length > 0 && <Separator className="my-12 md:my-16" />}


        {/* Growth & Journey Timeline */}
        {timelineEventsData.length > 0 && (
          <div>
            <h3 className="text-2xl md:text-3xl font-headline font-semibold text-center mb-10">
              My Journey So Far <span role="img" aria-label="Scroll emoji">📜</span>
            </h3>
            <div className="relative">
              {/* Timeline Line */}
              <div className="hidden md:block absolute top-0 left-1/2 w-0.5 h-full bg-border -translate-x-1/2"></div>
              
              {timelineEventsData.map((event, index) => (
                <div key={event.id} className={`flex md:items-center mb-8 md:mb-0 ${index % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                  <div className="hidden md:flex w-1/2"></div> {/* Spacer for desktop */}
                  <div className="relative md:w-1/2 md:pl-8 md:pr-8">
                    {/* Timeline Dot for desktop */}
                    <div className={`hidden md:block absolute top-1/2 left-0 -translate-y-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background ${index % 2 === 0 ? 'md:-ml-[9px] md:left-auto md:right-0 md:-mr-[9px]' : 'md:-ml-[9px]'}`}></div>
                    {/* Timeline Dot for mobile (always on left) */}
                    <div className={`md:hidden absolute top-2 left-[-22px] w-4 h-4 rounded-full bg-primary border-4 border-background`}></div>
                    {/* Vertical line for mobile */}
                    <div className="md:hidden absolute top-0 left-[-15px] w-0.5 h-full bg-border"></div>

                    <Card className="shadow-md ml-4 md:ml-0">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <CardTitle className="font-headline text-lg">{event.title}</CardTitle>
                          <span className="text-sm font-semibold text-primary">{event.year}</span>
                        </div>
                        {event.icon && React.createElement(event.icon, {className: "h-6 w-6 text-accent mt-1"})}
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">{event.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
