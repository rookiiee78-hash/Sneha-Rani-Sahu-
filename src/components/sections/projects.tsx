import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ExternalLink } from 'lucide-react';
import Link from 'next/link';

const projects = [
  {
    title: 'Project Alpha',
    description: 'wgwerhhrwh',
    image: PlaceHolderImages.find((p) => p.id === 'project-1'),
    link: '#',
  },
  {
    title: 'Project Beta',
    description: 'wgwerhhrwh',
    image: PlaceHolderImages.find((p) => p.id === 'project-2'),
    link: '#',
  },
  {
    title: 'Project Gamma',
    description: 'wgwerhhrwh',
    image: PlaceHolderImages.find((p) => p.id === 'project-3'),
    link: '#',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-block rounded-lg bg-primary px-3 py-1 text-sm text-primary-foreground mb-4">
            Portfolio
          </div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            My Notable Projects
          </h2>
          <p className="mt-4 text-muted-foreground">
            A selection of projects that showcase my skills and creativity.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.title} className="group relative overflow-hidden rounded-lg shadow-lg transition-transform duration-300 hover:-translate-y-2">
              {project.image && (
                <Image
                  src={project.image.imageUrl}
                  alt={project.title}
                  width={600}
                  height={400}
                  className="h-60 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={project.image.imageHint}
                />
              )}
              <div className="absolute inset-0 bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end p-6">
                <h3 className="font-headline text-2xl font-bold text-white">{project.title}</h3>
                <p className="mt-2 text-sm text-gray-300">{project.description}</p>
                <Link href={project.link} className="mt-4 inline-flex items-center text-primary-foreground font-semibold hover:underline">
                  View Project <ExternalLink className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
