import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="py-16 sm:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-block rounded-lg bg-primary px-3 py-1 text-sm text-primary-foreground mb-4">
            Education
          </div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            My Academic Journey
          </h2>
          <p className="mt-4 text-muted-foreground">
            Foundations of my knowledge and expertise.
          </p>
        </div>
        <div className="mt-12 flex justify-center">
          <Card className="w-full max-w-2xl shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-primary/20 bg-background/50">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-primary/10 p-3">
                  <GraduationCap className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <CardTitle className="font-headline text-2xl">
                    Bachelor of Technology in Computer Science
                  </CardTitle>
                  <CardDescription>University of Technology (2018 - 2022)</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                This section highlights the formal education that has shaped my professional skills and theoretical understanding. It represents a commitment to learning and a foundation for continuous growth in my field.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Education;
