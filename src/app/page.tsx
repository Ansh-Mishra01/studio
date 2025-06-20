
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/home/HeroSection';
import CategorySection from '@/components/home/CategorySection';
import ChefPicksSection from '@/components/home/ChefPicksSection';
import SkillMatchModal from '@/components/home/SkillMatchModal';
import InventorySectionDisplay from '@/components/inventory/InventorySectionDisplay';
import { skillsData, certificationsData, activitiesData } from '@/data/portfolio-data';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <CategorySection />
        <ChefPicksSection />

        <section id="homepage-inventory" className="py-16 md:py-24 bg-secondary/10">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">
                My Professional Toolkit <span role="img" aria-label="Toolbox emoji">🧰</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                A glimpse into the skills, certifications, and activities that shape my capabilities.
              </p>
            </div>
            <div className="space-y-16 md:space-y-20">
              <InventorySectionDisplay
                id="home-skills"
                title="Key Skills"
                sectionEmoji="🎯"
                items={skillsData}
                itemType="skill"
              />
              <Separator />
              <InventorySectionDisplay
                id="home-certifications"
                title="Certifications"
                sectionEmoji="📜"
                items={certificationsData}
                itemType="certification"
              />
              <Separator />
              <InventorySectionDisplay
                id="home-activities"
                title="Curricular & Extra Activities"
                sectionEmoji="🏆"
                items={activitiesData}
                itemType="activity"
              />
            </div>
          </div>
        </section>

        <section className="py-16 text-center bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <h2 className="text-3xl md:text-4xl font-headline font-bold mb-6">
                    Need a Personalized Recommendation? <span role="img" aria-label="Thinking face emoji">🤔</span>
                </h2>
                <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
                    Let our AI Sommelier suggest the perfect projects from my portfolio to match your company or role!
                </p>
                <SkillMatchModal />
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
