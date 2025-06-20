
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { caseStudiesData, timelineEventsData } from '@/data/portfolio-data'; // Removed testimonialsData as it's no longer directly used here
import { Star, Briefcase, GraduationCap, Lightbulb, Zap, Users, ChevronRight, CheckCircle, Brain, Book, Gamepad, UserCircle, Pocket } from 'lucide-react';
import type { CaseStudy } from '@/lib/types';

const FeaturedCaseStudyCard = ({ caseStudy }: { caseStudy: CaseStudy }) => (
  <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
    <div className="relative h-48 w-full">
      <Image
        src={caseStudy.imageUrls[0]}
        alt={caseStudy.title}
        fill
        style={{ objectFit: 'cover' }}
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

const InfoCard: React.FC<{title: string, titleEmoji?: string, icon?: React.ElementType, children: React.ReactNode}> = ({ title, titleEmoji, icon: Icon, children }) => (
  <Card className="bg-card/50 shadow-md">
    <CardHeader>
      <CardTitle className="font-headline text-xl flex items-center">
        {Icon && <Icon className="h-6 w-6 mr-3 text-primary" />}
        {titleEmoji && <span className="mr-2 text-2xl" role="img" aria-label={`${title} emoji`}>{titleEmoji}</span>}
        {title}
      </CardTitle>
    </CardHeader>
    <CardContent className="text-foreground/90 space-y-3">
      {children}
    </CardContent>
  </Card>
);


export default function ChefPicksSection() {
  const featuredStudies = caseStudiesData.filter(cs => cs.featured).slice(0, 3);
  const newContentAvailable = true; // Flag to indicate new content is present

  return (
    <section id="chefs-picks" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">
            Chef&apos;s Specials <Star className="inline-block h-8 w-8 text-yellow-400 fill-yellow-400" />
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A taste of my finest work, seasoned with experience.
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
        
        {(featuredStudies.length > 0 || newContentAvailable || timelineEventsData.length > 0) && <Separator className="my-12 md:my-16" />}

        {/* New "More About Me" Section */}
        <div className="mb-16">
          <h3 className="text-2xl md:text-3xl font-headline font-semibold text-center mb-10">
            A Deeper Look: My Philosophy & Approach <Lightbulb className="inline-block h-7 w-7 text-primary" />
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <InfoCard title="My Work Ethos" titleEmoji="💼" icon={Briefcase}>
              <blockquote className="italic border-l-4 border-primary pl-4 py-2 bg-secondary/30 rounded-r-md">
                I&apos;m not just a builder — I’m a <strong>listener</strong>, a <strong>connector</strong>, and a <strong>thought partner</strong>.
                I approach product and design with a coach mindset: empowering ideas, spotting blind spots, and helping teams move from chaos to clarity.
              </blockquote>
              <ul className="list-disc list-inside space-y-1 pl-2">
                <li>I ask the <strong>right questions</strong>, not just give quick answers.</li>
                <li>I help people <strong>zoom out to strategy</strong> and <strong>zoom in on user pain</strong>.</li>
                <li>I believe in making people feel <strong>seen, heard, and supported</strong> — not overwhelmed by jargon.</li>
              </ul>
              <blockquote className="italic border-l-4 border-primary pl-4 py-2 bg-secondary/30 rounded-r-md">
                Whether it&apos;s user journeys, career advice, or pitch feedback — I’m the *&quot;Calm Coach&quot;* with frameworks, not force.
              </blockquote>
            </InfoCard>

            <InfoCard title="My Interests" titleEmoji="🌱" icon={Brain}>
              <p>Fuel That Feeds My Mind:</p>
              <ul className="list-disc list-inside space-y-1 pl-2">
                <li>🧠 <strong>Behavioral Design</strong> – Why people do what they do (and how we can shape better habits)</li>
                <li>📚 <strong>Philosophy + Psychology</strong> – Especially around identity, perception, and emotion</li>
                <li>🎨 <strong>Visual Storytelling</strong> – Through decks, branding, and poetic product writing</li>
                <li>🧩 <strong>No-Code Building</strong> – I love rapid prototyping with tools like Firebase, Notion, and GPT</li>
                <li>🎵 <strong>Music Moodboarding</strong> – Finding that one perfect song for a product vibe or a case study</li>
              </ul>
            </InfoCard>

            <InfoCard title="My Hobbies" titleEmoji="🏓" icon={Gamepad}>
              <p>What Keeps Me Human:</p>
              <ul className="list-disc list-inside space-y-1 pl-2">
                <li>🎧 Making emotion-based playlists (yep, I overthink song order )</li>
                <li>✍️ Journaling + Medium writing — about life, product, and feelings</li>
                <li>🍜 Cafe hopping to people-watch and take random inspiration notes</li>
                <li>📹 Creating mock campaigns for imaginary brands</li>
                <li>🎮 Breaking apps down — like a reverse UX chef dissecting the recipe</li>
              </ul>
            </InfoCard>

            <InfoCard title="My Personality + Nature" titleEmoji="✨" icon={UserCircle}>
               <blockquote className="italic border-l-4 border-primary pl-4 py-2 bg-secondary/30 rounded-r-md">
                Calm. Observant. Deeply empathetic.
                I’m the kind of person who speaks less, <strong>thinks more</strong>, and when I do speak — it’s to <strong>connect</strong>, not just reply.
              </blockquote>
              <ul className="list-disc list-inside space-y-1 pl-2">
                <li>🧘‍♂️ <strong>Introvert with extrovert intuition</strong></li>
                <li>🧠 <strong>Strategic but grounded</strong> — always seeing the bigger picture</li>
                <li>💬 <strong>Good with silence, better with stories</strong></li>
                <li>🎯 <strong>Impact over attention</strong> — I don’t want to be famous, I want to be *remembered*</li>
              </ul>
            </InfoCard>
          </div>
          <div className="mt-8">
            <InfoCard title="My Portfolio Caption" titleEmoji="🔥" icon={Pocket}>
              <blockquote className="text-center italic text-lg md:text-xl text-primary font-semibold py-2">
                “I’m not just a product thinker. I’m a pattern-seeker, a feeling-finder, and a strategy whisperer. Human-first, always.”
              </blockquote>
            </InfoCard>
          </div>
        </div>
        
        {(newContentAvailable || timelineEventsData.length > 0) && <Separator className="my-12 md:my-16" />}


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
                        <p className="text-sm text-muted-foreground whitespace-pre-line">{event.description}</p>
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

