
'use client';

import { useEffect, useState } from 'react';
import { useUser } from '@/firebase/auth/use-user';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { doc, setDoc, getFirestore, onSnapshot } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

export default function AdminContactPage() {
  const { user, loading: userLoading } = useUser();
  const [email, setEmail] = useState('');
  const [github, setGithub] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [twitter, setTwitter] = useState('');
  const [loadingData, setLoadingData] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();
  const db = getFirestore();

  useEffect(() => {
    if (user) {
      setLoadingData(true);
      const contactDocRef = doc(db, 'users', user.uid, 'contact', 'details');
      
      const unsubscribe = onSnapshot(contactDocRef, (doc) => {
        if (doc.exists()) {
          const data = doc.data();
          setEmail(data.email || '');
          setGithub(data.github || '');
          setLinkedin(data.linkedin || '');
          setTwitter(data.twitter || '');
        } else {
            setEmail('');
            setGithub('');
            setLinkedin('');
            setTwitter('');
        }
        setLoadingData(false);
      }, (error) => {
        console.error("Error fetching contact data:", error);
        toast({ variant: 'destructive', title: 'Error', description: 'Could not fetch contact details.' });
        setLoadingData(false);
      });

      return () => unsubscribe();
    }
  }, [user, db, toast]);

  const handleSave = async () => {
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'You must be logged in to save.',
      });
      return;
    }

    setIsSaving(true);
    try {
      const contactDocRef = doc(db, 'users', user.uid, 'contact', 'details');
      await setDoc(contactDocRef, { email, github, linkedin, twitter }, { merge: true });
      toast({
        title: 'Success!',
        description: 'Your contact information has been updated.',
      });
    } catch (error) {
      console.error('Error saving contact data:', error);
      toast({
        variant: 'destructive',
        title: 'Uh oh!',
        description: 'Something went wrong while saving.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (userLoading || loadingData) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-8 w-1/2" />
          <Skeleton className="h-4 w-3/4" />
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-10 w-full" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-10 w-full" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-10 w-full" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-10 w-full" />
          </div>
          <Skeleton className="h-10 w-24" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Manage Contact Information</CardTitle>
        <CardDescription>
          Update your contact details and social media links.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid w-full max-w-lg gap-1.5">
          <Label htmlFor="email" className="flex items-center gap-2"><Mail className="h-4 w-4" />Email Address</Label>
          <Input id="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        <div className="grid w-full max-w-lg gap-1.5">
          <Label htmlFor="github" className="flex items-center gap-2"><Github className="h-4 w-4" />GitHub URL</Label>
          <Input id="github" value={github} onChange={(e) => setGithub(e.target.value)} placeholder="https://github.com/your-username" />
        </div>
        <div className="grid w-full max-w-lg gap-1.5">
          <Label htmlFor="linkedin" className="flex items-center gap-2"><Linkedin className="h-4 w-4" />LinkedIn URL</Label>
          <Input id="linkedin" value={linkedin} onChange={(e) => setLinkedin(e.target.value)} placeholder="https://linkedin.com/in/your-profile" />
        </div>
        <div className="grid w-full max-w-lg gap-1.5">
          <Label htmlFor="twitter" className="flex items-center gap-2"><Twitter className="h-4 w-4" />Twitter URL</Label>
          <Input id="twitter" value={twitter} onChange={(e) => setTwitter(e.target.value)} placeholder="https://twitter.com/your-handle" />
        </div>
        <Button onClick={handleSave} disabled={isSaving}>
          {isSaving ? 'Saving...' : 'Save Contact Info'}
        </Button>
      </CardContent>
    </Card>
  );
}
