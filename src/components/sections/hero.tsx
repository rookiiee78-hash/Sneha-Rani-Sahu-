import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
  const profileImage = PlaceHolderImages.find(p => p.id === 'profile-picture');

  return (
    <section id="home" className="relative w-full h-[calc(100vh-4rem)] overflow-hidden">
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-primary/20 rounded-full filter blur-3xl opacity-30 animate-blob-spin -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-accent/20 rounded-full filter blur-3xl opacity-30 animate-blob-spin animation-delay-4000 -translate-x-1/2 -translate-y-1/2"></div>

      <div className="container relative z-10 mx-auto flex h-full flex-col items-center justify-center gap-8 px-4 text-center md:flex-row md:justify-between md:text-left">
        <div className="max-w-2xl">
          <h1 className="font-headline text-5xl font-bold tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[200%_auto] animate-background-pan">
              hgvchviwbjkwrgbkj
            </span>
          </h1>
          <p className="mt-4 max-w-lg text-lg text-muted-foreground sm:text-xl">
            erhsje4ysjei4s6e
          </p>
          <div className="mt-8 flex gap-4 justify-center md:justify-start">
            <Button asChild size="lg">
              <Link href="#contact">Get in Touch</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#projects">View My Work <ArrowDown className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
        <div className="relative">
          {profileImage && (
            <Image
              src={profileImage.imageUrl}
              alt={profileImage.description}
              width={300}
              height={300}
              priority
              className="rounded-full object-cover border-8 border-background/50 shadow-2xl"
              data-ai-hint={profileImage.imageHint}
            />
          )}
          <div className="absolute inset-0 rounded-full border-4 border-primary/50 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
