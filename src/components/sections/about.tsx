'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { UserCircle } from 'lucide-react';
import { collection, onSnapshot, query, limit } from 'firebase/firestore';
import { getFirestore } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

const About = () => {
  const [bio, setBio] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const db = getFirestore();
    const usersColRef = query(collection(db, 'users'), limit(1));
    
    const unsubscribe = onSnapshot(usersColRef, (snapshot) => {
      if (!snapshot.empty) {
        const userData = snapshot.docs[0].data();
        setBio(userData.bio || 'I am a passionate web developer...');
      } else {
         setBio('I am a passionate web developer with a knack for creating modern and engaging digital experiences. I specialize in front-end technologies and love bringing ideas to life with clean code and powerful functionality.');
      }
      setLoading(false);
    }, (error) => {
        console.error("Error fetching about data:", error);
        setBio('Failed to load bio.');
        setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <section id="about" className="bg-secondary full-screen-section py-16 sm:py-24">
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
            {loading ? (
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            ) : (
              <p className="text-lg text-muted-foreground leading-relaxed">
                {bio}
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default About;
