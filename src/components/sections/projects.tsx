'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { collection, onSnapshot, query, limit, orderBy } from 'firebase/firestore';
import { getFirestore } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

type Project = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  link: string;
};

const Projects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const db = getFirestore();
    const usersColRef = query(collection(db, 'users'), limit(1));

    const unsubscribeUsers = onSnapshot(usersColRef, (userSnapshot) => {
      if (!userSnapshot.empty) {
        const userId = userSnapshot.docs[0].id;
        const projectsColRef = query(collection(db, 'users', userId, 'projects'), orderBy('createdAt', 'desc'));
        
        const unsubscribeProjects = onSnapshot(projectsColRef, (projectsSnapshot) => {
            const projectsData = projectsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
            setProjects(projectsData);
            setLoading(false);
        }, (error) => {
            console.warn("Could not fetch projects, collection may not exist yet for this user.", error)
            setProjects([]);
            setLoading(false);
        });

        return () => unsubscribeProjects();
      } else {
        setLoading(false);
        setProjects([]);
      }
    }, (error) => {
      console.error("Error fetching user data:", error);
      setLoading(false);
    });

    return () => unsubscribeUsers();
  }, []);

  return (
    <section id="projects" className="full-screen-section bg-secondary py-16 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-block rounded-lg bg-primary px-3 py-1 text-sm text-primary-foreground mb-4">
            Portfolio
          </div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            My Notable Projects
          </h2>
          <p className="mt-4 text-muted-foreground">
            A selection of projects that showcase my skills and creativity.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {loading ? (
             [...Array(3)].map((_, i) => <Skeleton key={i} className="h-80 w-full" />)
          ) : projects.length === 0 ? (
            <div className="col-span-full text-center text-muted-foreground">
              <p>No projects have been added yet.</p>
            </div>
          ) : (
            projects.map((project) => (
              <Card key={project.id} className="group relative overflow-hidden rounded-lg shadow-lg transition-transform duration-300 hover:-translate-y-2 bg-background">
                {project.imageUrl && (
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    width={600}
                    height={400}
                    className="h-60 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end p-6">
                  <h3 className="font-headline text-2xl font-bold text-white">{project.title}</h3>
                  <p className="mt-2 text-sm text-gray-300">{project.description}</p>
                  <Link href={project.link || '#'} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center text-primary font-semibold hover:underline">
                    View Project <ExternalLink className="ml-2 h-4 w-4" />
                  </Link>
                </div>
                 <CardContent className="p-6 opacity-100 transition-opacity duration-300 group-hover:opacity-0">
                   <h3 className="font-headline text-xl font-bold">{project.title}</h3>
                   <p className="mt-2 text-sm text-muted-foreground">{project.description}</p>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
