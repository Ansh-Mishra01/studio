
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/home/HeroSection';
import CategorySection from '@/components/home/CategorySection';
import ChefPicksSection from '@/components/home/ChefPicksSection';
import SkillMatchModal from '@/components/home/SkillMatchModal';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <CategorySection />
        <ChefPicksSection />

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
