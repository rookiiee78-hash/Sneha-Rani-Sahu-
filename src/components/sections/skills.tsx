import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CodeXml, Database, Cloud, Server, Palette, Bot } from 'lucide-react';
import React from 'react';

const skillsList = [
  { name: 'React', icon: <CodeXml className="h-8 w-8" /> },
  { name: 'Next.js', icon: <CodeXml className="h-8 w-8" /> },
  { name: 'Node.js', icon: <Server className="h-8 w-8" /> },
  { name: 'MongoDB', icon: <Database className="h-8 w-8" /> },
  { name: 'Tailwind CSS', icon: <Palette className="h-8 w-8" /> },
  { name: 'Firebase', icon: <Cloud className="h-8 w-8" /> },
];

const Skills = () => {
  return (
    <section id="skills" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-block rounded-lg bg-primary px-3 py-1 text-sm text-primary-foreground mb-4">
            Skills
          </div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            My Technical Arsenal
          </h2>
          <p className="mt-4 text-muted-foreground">
            A collection of technologies and concepts I'm proficient with.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {skillsList.map((skill) => (
            <Card
              key={skill.name}
              className="group flex flex-col items-center justify-center p-6 text-center shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-2 hover:bg-primary/5 bg-secondary"
            >
              <div className="rounded-full bg-primary/10 p-4 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                {skill.icon}
              </div>
              <p className="mt-4 text-sm font-semibold">{skill.name}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
