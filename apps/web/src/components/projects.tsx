import { FolderOpen } from 'lucide-react';
import { AnimatedCard } from '@/components/animated-card';
import { CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SectionHeading } from '@/components/ui/section-heading';

const projects = [
  {
    id: 'project-1',
    title: 'Project One',
    description: 'Short description about the project.',
    href: '/projects/project-1',
    image: {
      src: 'https://placehold.co/600x338/png',
      alt: 'Project One thumbnail',
    },
  },
  {
    id: 'project-2',
    title: 'Project Two',
    description: 'Short description about the project.',
    href: '/projects/project-1',
    image: {
      src: 'https://placehold.co/600x338/png',
      alt: 'Project Two thumbnail',
    },
  },
];

export default function Projects() {
  return (
    <section className="space-y-6 pt-30" id="projects">
      {/* Text */}
      <SectionHeading
        description="Engineering is innovation. Staying on top of trends is crucial. Also, I like to build things."
        icon={FolderOpen}
        label="Side Projects"
        title="Staying on top of trends"
      />
      {/* Project Cards */}
      <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2">
        {projects.map((project) => (
          <div className="flex h-full w-full" key={project.id}>
            <AnimatedCard className="flex h-full w-full flex-1 flex-col gap-2 overflow-hidden">
              <a className="block h-full" href={project.href}>
                <div className="aspect-[16/9] w-full overflow-hidden bg-muted">
                  <picture>
                    <img
                      alt={project.image.alt}
                      className="h-full w-full object-cover transition-transform group-hover:scale-[1.03]"
                      loading="lazy"
                      src={project.image.src}
                    />
                  </picture>
                </div>
                <CardHeader className="flex-0">
                  <CardTitle>
                    <h3 className="font-semibold text-lg">{project.title}</h3>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col justify-between">
                  <p className="whitespace-pre-line break-words text-muted-foreground">
                    {project.description}
                  </p>
                </CardContent>
              </a>
            </AnimatedCard>
          </div>
        ))}
      </div>
    </section>
  );
}
