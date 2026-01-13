'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { collection, onSnapshot, query, limit, orderBy } from 'firebase/firestore';
import { getFirestore } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { Progress } from '@/components/ui/progress';
import { DynamicIcon } from '../ui/dynamic-icon';

type Skill = {
  id: string;
  name: string;
  level: number;
  description: string;
  icon?: string;
};

const Skills = () => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const db = getFirestore();
    const usersColRef = query(collection(db, 'users'), limit(1));

    const unsubscribeUsers = onSnapshot(usersColRef, (userSnapshot) => {
      if (!userSnapshot.empty) {
        const userId = userSnapshot.docs[0].id;
        const skillsColRef = query(collection(db, 'users', userId, 'skills'), orderBy('createdAt', 'desc'));
        
        const unsubscribeSkills = onSnapshot(skillsColRef, (skillsSnapshot) => {
            const skillsData = skillsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Skill));
            setSkills(skillsData);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching skills:", error);
            setLoading(false);
            setSkills([]);
        });
        
        return () => unsubscribeSkills();

      } else {
        setLoading(false);
        setSkills([]);
      }
    }, (error) => {
      console.error("Error fetching user for skills:", error);
      setLoading(false);
    });

    return () => unsubscribeUsers();
  }, []);

  return (
    <section id="skills" className="full-screen-section py-16 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            My Skills
          </h2>
           <div className="mx-auto mt-2 h-1.5 w-20 rounded-full bg-primary" />
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {loading ? (
            [...Array(4)].map((_, i) => (
                <Card key={i} className="bg-secondary p-6">
                    <div className='flex items-center justify-between mb-4'>
                        <div className='flex items-center gap-4'>
                            <Skeleton className='h-8 w-8 rounded-full' />
                            <Skeleton className='h-5 w-32' />
                        </div>
                        <Skeleton className='h-5 w-10' />
                    </div>
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-full" />
                </Card>
            ))
          ) : skills.length === 0 ? (
            <div className="col-span-full text-center text-muted-foreground">
                No skills added yet.
            </div>
          ) : (
            skills.map((skill) => (
              <Card
                key={skill.id}
                className="group p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 bg-secondary border-border/50"
              >
                  <CardContent className="p-0">
                      <div className="flex items-center justify-between mb-2">
                          <div className='flex items-center gap-3'>
                            <DynamicIcon name={skill.icon} className="h-6 w-6 text-primary" />
                            <p className="font-semibold">{skill.name}</p>
                          </div>
                          <span className="text-sm font-bold text-primary">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} className="h-2 mb-4" />
                       <p className="text-sm text-muted-foreground mt-2">{skill.description}</p>
                  </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default Skills;
