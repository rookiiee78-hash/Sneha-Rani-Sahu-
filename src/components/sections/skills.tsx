'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { CodeXml, Database, Cloud, Server, Palette, Bot, Star } from 'lucide-react';
import { collection, onSnapshot, query, limit, getDocs, orderBy } from 'firebase/firestore';
import { getFirestore } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

type Skill = {
  id: string;
  name: string;
};

// A simple mapping to assign icons. You can extend this.
const iconMap: { [key: string]: React.ReactNode } = {
  react: <CodeXml className="h-8 w-8" />,
  nextjs: <CodeXml className="h-8 w-8" />,
  'next.js': <CodeXml className="h-8 w-8" />,
  nodejs: <Server className="h-8 w-8" />,
  'node.js': <Server className="h-8 w-8" />,
  mongodb: <Database className="h-8 w-8" />,
  firebase: <Cloud className="h-8 w-8" />,
  tailwindcss: <Palette className="h-8 w-8" />,
  'tailwind css': <Palette className="h-8 w-8" />,
  genai: <Bot className="h-8 w-8" />,
  default: <Star className="h-8 w-8" />,
};

const getIconForSkill = (skillName: string) => {
  const normalizedName = skillName.toLowerCase().replace(/\s/g, '');
  return iconMap[normalizedName] || iconMap.default;
};

const Skills = () => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const db = getFirestore();
    const usersColRef = query(collection(db, 'users'), limit(1));

    const unsubscribe = onSnapshot(usersColRef, async (userSnapshot) => {
      if (!userSnapshot.empty) {
        const userId = userSnapshot.docs[0].id;
        const skillsColRef = query(collection(db, 'users', userId, 'skills'), orderBy('name', 'asc'));
        
        const skillsSnapshot = await getDocs(skillsColRef);
        const skillsData = skillsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Skill));
        setSkills(skillsData);
      }
      setLoading(false);
    }, (error) => {
      console.error("Error fetching skills:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <section id="skills" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-block rounded-lg bg-primary px-3 py-1 text-sm text-primary-foreground mb-4">
            Skills
          </div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            My Technical Arsenal
          </h2>
          <p className="mt-4 text-muted-foreground">
            A collection of technologies and concepts I'm proficient with.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {loading ? (
            [...Array(6)].map((_, i) => (
              <Card key={i} className="flex flex-col items-center justify-center p-6 text-center bg-secondary">
                 <Skeleton className="h-16 w-16 rounded-full" />
                 <Skeleton className="mt-4 h-4 w-20" />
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
                className="group flex flex-col items-center justify-center p-6 text-center shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-2 hover:bg-primary/5 bg-secondary"
              >
                <div className="rounded-full bg-primary/10 p-4 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  {getIconForSkill(skill.name)}
                </div>
                <p className="mt-4 text-sm font-semibold">{skill.name}</p>
              </Card>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default Skills;
