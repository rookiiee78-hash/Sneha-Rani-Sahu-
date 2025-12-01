import { Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Senior Web Developer',
      details: 'Tech Solutions Inc. | 2022 - Present',
      year: '2022 - Present',
      description: 'Leading front-end development for client projects, focusing on React, Next.js, and modern CSS frameworks. Responsible for mentoring junior developers and implementing best practices.',
    },
    {
      title: 'Junior Web Developer',
      details: 'Creative Agency | 2020 - 2022',
      year: '2020 - 2022',
      description: 'Developed and maintained client websites using WordPress, JavaScript, and PHP. Gained foundational skills in web development and client communication.',
    },
  ];

  return (
    <section id="experience" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-block rounded-lg bg-primary px-3 py-1 text-sm text-primary-foreground mb-4">
            Experience
          </div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            My Professional Timeline
          </h2>
          <p className="mt-4 text-muted-foreground">
            A summary of where I've made my mark.
          </p>
        </div>
        <div className="relative mt-12">
          <div
            className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-border"
            aria-hidden="true"
          ></div>
          {experiences.map((exp, index) => (
            <div key={index} className="relative mb-12">
              <div className="flex items-center">
                <div className="z-10 flex w-1/2 justify-end pr-8">
                  {index % 2 === 0 && (
                     <div className="w-full max-w-sm rounded-lg bg-card p-6 shadow-md transition-shadow hover:shadow-lg bg-secondary">
                        <h3 className="font-headline text-xl font-semibold">{exp.title}</h3>
                        <p className="mt-1 text-sm font-medium text-primary">{exp.details}</p>
                        <p className="mt-2 text-muted-foreground">{exp.description}</p>
                    </div>
                  )}
                </div>
                <div className="absolute left-1/2 top-1/2 z-20 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-background bg-primary"></div>
                <div className="flex w-1/2 justify-start pl-8">
                  {index % 2 !== 0 ? (
                    <div className="w-full max-w-sm rounded-lg bg-card p-6 shadow-md transition-shadow hover:shadow-lg bg-secondary">
                      <h3 className="font-headline text-xl font-semibold">{exp.title}</h3>
                      <p className="mt-1 text-sm font-medium text-primary">{exp.details}</p>
                      <p className="mt-2 text-muted-foreground">{exp.description}</p>
                    </div>
                  ) : (
                    <div className="w-full max-w-sm text-left">
                       <p className="font-semibold text-primary">{exp.year}</p>
                    </div>
                  )}
                </div>
              </div>
               {index % 2 !== 0 && (
                <div className="flex items-center">
                  <div className="z-10 flex w-1/2 justify-end pr-8">
                    <div className="w-full max-w-sm text-right">
                       <p className="font-semibold text-primary">{exp.year}</p>
                    </div>
                  </div>
                  <div className="w-1/2"/>
                </div>
               )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


export default Experience;
