import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BrainCircuit, Code, SearchCheck } from 'lucide-react';
import React from 'react';

const servicesList = [
  {
    title: 'Strategic Consulting',
    description: 'Providing expert advice to navigate complex technological landscapes and drive business growth.',
    icon: <BrainCircuit className="h-10 w-10 text-primary" />,
  },
  {
    title: 'Full-Stack Development',
    description: 'Building robust, scalable, and secure web applications from front-end to back-end.',
    icon: <Code className="h-10 w-10 text-primary" />,
  },
  {
    title: 'AI Integration',
    description: 'Integrating cutting-edge AI models and solutions to enhance product capabilities and user experiences.',
    icon: <SearchCheck className="h-10 w-10 text-primary" />,
  },
];

const Services = () => {
  return (
    <section id="services" className="bg-secondary py-16 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-block rounded-lg bg-primary px-3 py-1 text-sm text-primary-foreground mb-4">
            Services
          </div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            What I Offer
          </h2>
          <p className="mt-4 text-muted-foreground">
            Leveraging my skills ("rjryeetetetjetj") to provide value-driven solutions.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {servicesList.map((service) => (
            <Card key={service.title} className="group overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl hover:border-primary/50">
              <CardHeader className="flex flex-row items-start gap-4">
                {service.icon}
                <div className='flex-1'>
                  <CardTitle className="font-headline text-xl">{service.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>{service.description}</CardDescription>
              </CardContent>
               <div className="h-1 w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent transition-all duration-300 group-hover:via-primary/50" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
