import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { UserCircle } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="bg-secondary py-16 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
            <div className="inline-block rounded-lg bg-primary px-3 py-1 text-sm text-primary-foreground mb-4">
                About Me
            </div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            A Glimpse Into My World
          </h2>
        </div>

        <Card className="mt-12 max-w-4xl mx-auto shadow-md hover:shadow-lg transition-shadow bg-background/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserCircle className="text-primary" />
              <span>Bio</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I am a passionate web developer with a knack for creating modern and engaging digital experiences. I specialize in front-end technologies and love bringing ideas to life with clean code and powerful functionality.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default About;
