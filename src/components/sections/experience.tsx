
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

    const unsubscribe = onSnapshot(usersColRef, async (userSnapshot) => {
      if (!userSnapshot.empty) {
        const userId = userSnapshot.docs[0].id;
        const expColRef = query(collection(db, 'users', userId, 'experiences'), orderBy('endDate', 'desc'));
        
        const expSnapshot = await getDocs(expColRef);
        const expData = expSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Experience));
        setExperiences(expData);
      }
      setLoading(false);
    }, (error) => {
      console.error("Error fetching data:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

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

        {loading ? (
           <div className="relative mt-12">
             <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-border" aria-hidden="true"></div>
             <div className="relative mb-12">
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
             <div className="relative mb-12">
                <div className="flex items-center">
                    <div className="z-10 flex w-1/2 justify-end pr-8">
                       <Skeleton className="h-8 w-24" />
                    </div>
                    <div className="absolute left-1/2 top-1/2 z-20 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-background bg-primary"></div>
                    <div className="flex w-1/2 justify-start pl-8">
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
            {experiences.map((exp, index) => (
              <div key={exp.id} className="relative mb-12">
                <div className="flex items-center">
                  <div className="z-10 flex w-1/2 justify-end pr-8">
                    {index % 2 === 0 && (
                      <div className="w-full max-w-sm rounded-lg bg-card p-6 shadow-md transition-shadow hover:shadow-lg bg-secondary">
                          <h3 className="font-headline text-xl font-semibold">{exp.title}</h3>
                          <p className="mt-1 text-sm font-medium text-primary">{exp.company}</p>
                          <p className="mt-2 text-muted-foreground">{exp.description}</p>
                      </div>
                    )}
                  </div>
                  <div className="absolute left-1/2 top-1/2 z-20 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-background bg-primary"></div>
                  <div className="flex w-1/2 justify-start pl-8">
                    {index % 2 !== 0 ? (
                      <div className="w-full max-w-sm rounded-lg bg-card p-6 shadow-md transition-shadow hover:shadow-lg bg-secondary">
                        <h3 className="font-headline text-xl font-semibold">{exp.title}</h3>
                        <p className="mt-1 text-sm font-medium text-primary">{exp.company}</p>
                        <p className="mt-2 text-muted-foreground">{exp.description}</p>
                      </div>
                    ) : (
                      <div className="w-full max-w-sm text-left">
                        <p className="font-semibold text-primary">{exp.startDate} - {exp.endDate}</p>
                      </div>
                    )}
                  </div>
                </div>
                {index % 2 !== 0 && (
                  <div className="flex items-center">
                    <div className="z-10 flex w-1/2 justify-end pr-8">
                      <div className="w-full max-w-sm text-right">
                        <p className="font-semibold text-primary">{exp.startDate} - {exp.endDate}</p>
                      </div>
                    </div>
                    <div className="w-1/2"/>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Experience;
