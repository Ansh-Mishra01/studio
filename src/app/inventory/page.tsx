import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import InventorySectionDisplay from '@/components/inventory/InventorySectionDisplay';
import { toolsData, certificationsData, skillsData, activitiesData } from '@/data/portfolio-data';
import { Separator } from '@/components/ui/separator';

export default function InventoryPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow py-12 md:py-16 bg-secondary/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-10 md:mb-16">
            <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4">
              My Ingredient List <span role="img" aria-label="Chef hat emoji">🧑‍🍳</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A detailed look at the tools, skills, certifications, and activities that make up my professional toolkit.
            </p>
          </div>

          <div className="space-y-16 md:space-y-20">
            <InventorySectionDisplay
              id="tools"
              title="Tools & Platforms"
              sectionEmoji="🛠️"
              items={toolsData}
              itemType="tool"
            />
            <Separator />
            <InventorySectionDisplay
              id="skills"
              title="Skills"
              sectionEmoji="🎯"
              items={skillsData}
              itemType="skill"
            />
            <Separator />
            <InventorySectionDisplay
              id="certifications"
              title="Certifications"
              sectionEmoji="📜"
              items={certificationsData}
              itemType="certification"
            />
            <Separator />
            <InventorySectionDisplay
              id="activities"
              title="Curricular & Extra Activities"
              sectionEmoji="🏆"
              items={activitiesData}
              itemType="activity"
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
