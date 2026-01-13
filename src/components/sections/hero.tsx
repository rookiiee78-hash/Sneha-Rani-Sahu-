
'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { collection, onSnapshot, query, limit } from 'firebase/firestore';
import { getFirestore } from 'firebase/firestore';
import { Skeleton } from '../ui/skeleton';

type UserData = {
  name: string;
  heroTitle: string;
  heroDescription: string;
  imageUrl?: string;
};

type Socials = {
    email?: string;
    github?: string;
    linkedin?: string;
    twitter?: string;
}

const Hero = () => {
  const defaultProfileImage = PlaceHolderImages.find(p => p.id === 'profile-picture');
  const [userData, setUserData] = useState<UserData | null>(null);
  const [socials, setSocials] = useState<Socials>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const db = getFirestore();
    const usersColRef = query(collection(db, 'users'), limit(1));

    const unsubscribe = onSnapshot(usersColRef, (userSnapshot) => {
      if (!userSnapshot.empty) {
        const userId = userSnapshot.docs[0].id;
        const userDoc = userSnapshot.docs[0].data();
        
        setUserData({
            name: userDoc.name || 'Sneha',
            heroTitle: userDoc.heroTitle || 'Web Developer',
            heroDescription: userDoc.heroDescription || 'Crafting modern digital experiences...',
            imageUrl: userDoc.imageUrl,
        });

        const contactColRef = query(collection(db, 'users', userId, 'contact'), limit(1));
        const unsubscribeContact = onSnapshot(contactColRef, (contactSnapshot) => {
            if(!contactSnapshot.empty) {
                setSocials(contactSnapshot.docs[0].data());
            } else {
                setSocials({});
            }
        });
        
        setLoading(false);
        return () => unsubscribeContact();
      } else {
         setUserData({
            name: 'Sneha',
            heroTitle: 'Web Developer',
            heroDescription: 'Crafting modern digital experiences with clean design and powerful functionality.'
         })
         setSocials({});
         setLoading(false);
      }
    }, (error) => {
      console.error("Error fetching data:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const profileImageSrc = userData?.imageUrl || defaultProfileImage?.imageUrl;

  return (
    <section id="home" className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden full-screen-section">
        <div className="absolute inset-0 bg-grid-white/[0.07] bg-center [mask-image:linear-gradient(to_bottom,white,transparent_30%,transparent_70%,white)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.15),transparent_40%)]"></div>
        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-background to-transparent z-10"></div>
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-background to-transparent z-10"></div>

      <div className="container relative z-20 mx-auto flex h-full flex-col items-center justify-center gap-12 px-4 text-center md:flex-row-reverse md:justify-center lg:gap-16">
        <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
          {profileImageSrc && (
            <Image
              src={profileImageSrc}
              alt={userData?.name || 'Profile picture'}
              fill
              priority
              className="rounded-full object-cover border-8 border-background/50 shadow-2xl"
              data-ai-hint={defaultProfileImage?.imageHint}
            />
          )}
          <div className="absolute inset-0 rounded-full border-4 border-primary/50 animate-pulse"></div>
        </div>
        <div className="max-w-2xl flex flex-col items-center md:items-start md:text-left">
          {loading ? (
             <Skeleton className="h-8 w-48 mb-4" />
          ) : (
             <Badge variant="outline" className='mb-4 text-sm py-1 px-3 self-start'>
                <span className="mr-2">👋</span> Hey, I'm {userData?.name || 'Sneha'}
             </Badge>
          )}
          {loading ? (
            <Skeleton className="h-24 w-full" />
          ) : (
            <h1 className="font-headline text-5xl font-bold tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
                <span className="relative">
                    {userData?.heroTitle}<span className="animate-pulse">|</span>
                    <span className="absolute -bottom-4 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-accent to-primary rounded-full"></span>
                </span>
            </h1>
          )}
          {loading ? (
            <div className='mt-8 space-y-2'>
                <Skeleton className='h-6 w-full' />
                <Skeleton className='h-6 w-2/3' />
            </div>
          ) : (
            <p className="mt-8 max-w-lg text-lg text-muted-foreground sm:text-xl">
                {userData?.heroDescription}
            </p>
          )}

          <div className="mt-8 flex gap-4 justify-center md:justify-start">
            <Button asChild size="lg" className="bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold">
              <Link href="#contact">Get In Touch</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#projects">Browse Projects</Link>
            </Button>
          </div>

          {loading ? (
             <Skeleton className='h-8 w-40 mt-8' />
          ) : (
            <div className="mt-8 flex items-center justify-center md:justify-start gap-4">
                    {socials?.email && (
                        <Link href={`mailto:${socials.email}`} aria-label="Email" target='_blank'>
                            <Mail className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
                        </Link>
                    )}
                    {socials?.github && socials.github !== '#' && (
                        <Link href={socials.github} aria-label="GitHub" target='_blank'>
                            <Github className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
                        </Link>
                    )}
                    {socials?.linkedin && socials.linkedin !== '#' && (
                        <Link href={socials.linkedin} aria-label="LinkedIn" target='_blank'>
                            <Linkedin className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
                        </Link>
                    )}
                     {socials?.twitter && socials.twitter !== '#' && (
                        <Link href={socials.twitter} aria-label="Twitter" target='_blank'>
                            <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
                        </Link>
                    )}
            </div>
           )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
