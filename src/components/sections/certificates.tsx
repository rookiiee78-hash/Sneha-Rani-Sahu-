
'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Building, Calendar } from 'lucide-react';
import { collection, onSnapshot, query, limit, orderBy } from 'firebase/firestore';
import { getFirestore } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

type Certificate = {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: 'Technical' | 'Soft Skill' | 'Award';
  imageUrl: string;
};

const Certificates = () => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const db = getFirestore();
    const usersColRef = query(collection(db, 'users'), limit(1));

    const unsubscribeUsers = onSnapshot(usersColRef, (userSnapshot) => {
      if (!userSnapshot.empty) {
        const userId = userSnapshot.docs[0].id;
        const certsColRef = query(collection(db, 'users', userId, 'certificates'), orderBy('year', 'desc'));
        
        const unsubscribeCerts = onSnapshot(certsColRef, (certsSnapshot) => {
            const certsData = certsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Certificate));
            setCertificates(certsData);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching certificates:", error);
            setLoading(false);
        });

        return () => unsubscribeCerts();
      } else {
        setLoading(false);
        setCertificates([]);
      }
    }, (error) => {
      console.error("Error fetching data:", error);
      setLoading(false);
    });

    return () => unsubscribeUsers();
  }, []);

  return (
    <section id="certificates" className="bg-background full-screen-section py-16 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-block rounded-lg bg-primary px-3 py-1 text-sm text-primary-foreground mb-4">
            Certificates & Awards
          </div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            My Credentials
          </h2>
          <p className="mt-4 text-muted-foreground">
            A collection of my professional certificates and awards.
          </p>
        </div>

        {loading ? (
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-80 w-full" />)}
          </div>
        ) : certificates.length === 0 ? (
          <div className='text-center mt-12'>
            <p className='text-muted-foreground'>No certificates to display yet.</p>
          </div>
        ) : (
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert) => (
              <Card key={cert.id} className="group flex flex-col overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:shadow-primary/20 bg-secondary">
                {cert.imageUrl ? (
                    <div className="relative h-48 w-full overflow-hidden bg-muted/20">
                        <Image
                            src={cert.imageUrl}
                            alt={cert.title}
                            fill
                            style={{objectFit: "contain"}}
                            className="p-2 transition-transform duration-300 group-hover:scale-105"
                        />
                    </div>
                ): (
                  <div className="flex h-48 w-full items-center justify-center bg-muted/20">
                    <Award className="h-12 w-12 text-muted-foreground" />
                  </div>
                )}
                <CardHeader>
                    <CardTitle>{cert.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow space-y-3">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Building className="h-4 w-4" />
                        <span>{cert.issuer}</span>
                    </div>
                     <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>{cert.year}</span>
                    </div>
                </CardContent>
                <CardFooter>
                    <Badge variant="outline">{cert.category}</Badge>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Certificates;
