
'use client';

import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, limit, getDocs, orderBy } from 'firebase/firestore';
import { getFirestore } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

type Experience = {
  id: string;
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
};

const Experience = () => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const db = getFirestore();
    const usersColRef = query(collection(db, 'users'), limit(1));

    const unsubscribeUsers = onSnapshot(usersColRef, (userSnapshot) => {
      if (!userSnapshot.empty) {
        const userId = userSnapshot.docs[0].id;
        const expColRef = query(collection(db, 'users', userId, 'experiences'), orderBy('endDate', 'desc'));
        
        const unsubscribeExperiences = onSnapshot(expColRef, (expSnapshot) => {
            const expData = expSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Experience));
            setExperiences(expData);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching experiences:", error);
            setLoading(false);
        });

        return () => unsubscribeExperiences();
      } else {
        setLoading(false);
        setExperiences([]);
      }
    }, (error) => {
      console.error("Error fetching user:", error);
      setLoading(false);
    });

    return () => unsubscribeUsers();
  }, []);

  const TimelineItem = ({ exp, index }: { exp: Experience; index: number }) => {
    const isLeft = index % 2 === 0;

    const CardContent = () => (
        <div className="w-full max-w-sm rounded-lg bg-card p-6 shadow-md transition-shadow hover:shadow-lg bg-secondary">
            <h3 className="font-headline text-xl font-semibold">{exp.title}</h3>
            <p className="mt-1 text-sm font-medium text-primary">{exp.company}</p>
            <p className="mt-2 text-muted-foreground">{exp.description}</p>
        </div>
    );
    
    const DateContent = () => (
        <div className={`w-full max-w-sm ${isLeft ? 'text-left' : 'text-right'}`}>
            <p className="font-semibold text-primary">{exp.startDate} - {exp.endDate}</p>
        </div>
    );

    return (
        <div className="relative">
            <div className="flex items-center">
                <div className={`z-10 flex w-1/2 ${isLeft ? 'justify-end pr-8' : 'justify-start pl-8'}`}>
                    {isLeft ? <CardContent /> : <DateContent />}
                </div>
                <div className="absolute left-1/2 top-1/2 z-20 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-background bg-primary"></div>
                <div className={`z-10 flex w-1/2 ${isLeft ? 'justify-start pl-8' : 'justify-end pr-8'}`}>
                     {!isLeft ? <CardContent /> : <DateContent />}
                </div>
            </div>
        </div>
    );
  };

  return (
    <section id="experience" className="full-screen-section py-16 sm:py-24">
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

        {loading ? (
           <div className="relative mt-12 space-y-12">
             <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-border" aria-hidden="true"></div>
             <div className="relative">
                <div className="flex items-center">
                    <div className="z-10 flex w-1/2 justify-end pr-8">
                       <Skeleton className="h-32 w-full max-w-sm" />
                    </div>
                    <div className="absolute left-1/2 top-1/2 z-20 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-background bg-primary"></div>
                    <div className="flex w-1/2 justify-start pl-8">
                        <Skeleton className="h-8 w-24" />
                    </div>
                </div>
             </div>
             <div className="relative">
                <div className="flex items-center">
                    <div className="z-10 flex w-1/2 justify-start pl-8">
                       <Skeleton className="h-8 w-24" />
                    </div>
                    <div className="absolute left-1/2 top-1/2 z-20 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-background bg-primary"></div>
                    <div className="flex w-1/2 justify-end pr-8">
                        <Skeleton className="h-32 w-full max-w-sm" />
                    </div>
                </div>
             </div>
           </div>
        ) : experiences.length === 0 ? (
          <div className="mt-12 text-center text-muted-foreground">
            <p>No work experience has been added yet.</p>
          </div>
        ) : (
          <div className="relative mt-12">
            <div
              className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-border"
              aria-hidden="true"
            ></div>
            <div className='relative space-y-12'>
                {experiences.map((exp, index) => (
                    <TimelineItem key={exp.id} exp={exp} index={index} />
                ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Experience;
