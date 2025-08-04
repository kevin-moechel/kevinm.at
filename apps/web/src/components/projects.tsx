import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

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
    <section className="mt-8" id="projects">
      <Card>
        <CardHeader>
          <CardTitle>
            <h2 className="font-semibold text-xl">Projects</h2>
          </CardTitle>
          <p className="text-muted-foreground">A few things I've built.</p>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <Card
                className="group overflow-hidden p-0 transition-shadow hover:shadow-md"
                key={project.id}
              >
                <a className="block" href={project.href}>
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
                  <div className="p-4">
                    <div className="font-medium">{project.title}</div>
                    <div className="text-muted-foreground text-sm">
                      {project.description}
                    </div>
                  </div>
                </a>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
