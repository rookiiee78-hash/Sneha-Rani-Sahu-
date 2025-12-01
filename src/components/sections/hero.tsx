import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { Github, Linkedin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const Hero = () => {
  const profileImage = PlaceHolderImages.find(p => p.id === 'profile-picture');

  return (
    <section id="home" className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.07] bg-center [mask-image:linear-gradient(to_bottom,white,transparent_30%,transparent_70%,white)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(128,0,128,0.2),transparent_40%)]"></div>
        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-background to-transparent z-10"></div>
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-background to-transparent z-10"></div>

      <div className="container relative z-20 mx-auto flex h-full flex-col items-center justify-center gap-8 px-4 text-center md:flex-row-reverse md:justify-between md:text-left">
        <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
          {profileImage && (
            <Image
              src={profileImage.imageUrl}
              alt={profileImage.description}
              fill
              priority
              className="rounded-full object-cover border-8 border-background/50 shadow-2xl"
              data-ai-hint={profileImage.imageHint}
            />
          )}
          <div className="absolute inset-0 rounded-full border-4 border-primary/50 animate-pulse"></div>
        </div>
        <div className="max-w-2xl">
          <Badge variant="outline" className='mb-4 text-sm py-1 px-3'>
            <span className="mr-2">👋</span> Hey, I'm Raghab
          </Badge>
          <h1 className="font-headline text-5xl font-bold tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
            <span className="relative">
                Web Developer<span className="animate-pulse">|</span>
                <span className="absolute -bottom-4 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-accent to-primary rounded-full"></span>
            </span>
          </h1>
          <p className="mt-8 max-w-lg text-lg text-muted-foreground sm:text-xl">
            Crafting modern digital experiences with clean design and powerful functionality.
          </p>
          <div className="mt-8 flex gap-4 justify-center md:justify-start">
            <Button asChild size="lg" className="bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold">
              <Link href="#contact">Get In Touch</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#projects">Browse Projects</Link>
            </Button>
          </div>
           <div className="mt-8 flex items-center justify-center md:justify-start gap-4 text-muted-foreground">
                <span>Follow me:</span>
                <Link href="#" aria-label="GitHub">
                    <Github className="h-5 w-5 hover:text-primary transition-colors" />
                </Link>
                 <Link href="#" aria-label="LinkedIn">
                    <Linkedin className="h-5 w-5 hover:text-primary transition-colors" />
                </Link>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
