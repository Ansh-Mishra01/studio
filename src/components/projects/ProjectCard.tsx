import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Project } from '@/lib/types';
import { Github, ExternalLink } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 h-full group bg-card">
      {project.imageUrl && (
        <div className="relative h-48 w-full">
          <Image
            src={project.imageUrl}
            alt={project.title}
            layout="fill"
            objectFit="cover"
            className="transition-transform duration-500 group-hover:scale-105"
            data-ai-hint={project.dataAiHint || 'project code'}
          />
        </div>
      )}
      <CardHeader className="pb-3">
        <CardTitle className="font-headline text-xl flex items-center">
          {project.emoji && <span className="mr-2 text-2xl">{project.emoji}</span>}
          {project.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <CardDescription className="text-sm line-clamp-3 mb-3 group-hover:text-foreground/90 transition-colors">
          {project.description}
        </CardDescription>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map(tech => (
            <Badge key={tech} variant="secondary" className="text-xs bg-primary/10 text-primary border-primary/30">{tech}</Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex justify-start space-x-3 pt-4">
        {project.repoUrl && (
          <Button variant="outline" size="sm" asChild className="hover:bg-accent/20 hover:border-accent">
            <Link href={project.repoUrl} target="_blank">
              <Github className="h-4 w-4 mr-2" /> GitHub
            </Link>
          </Button>
        )}
        {project.liveUrl && (
          <Button variant="default" size="sm" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href={project.liveUrl} target="_blank">
              <ExternalLink className="h-4 w-4 mr-2" /> Live Demo
            </Link>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
