import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProjectCard from '@/components/projects/ProjectCard';
import { projectsData } from '@/data/portfolio-data';

export default function ProjectsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow py-12 md:py-16 bg-secondary/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-10 md:mb-12">
            <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4">
              Projects I&apos;ve Built <span role="img" aria-label="Sparkles emoji">✨</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A collection of side projects, experiments, and coding adventures. These are the fun side dishes to my main courses!
            </p>
          </div>

          {projectsData.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {projectsData.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground text-lg">No projects here yet. Stay tuned for some exciting builds!</p>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
