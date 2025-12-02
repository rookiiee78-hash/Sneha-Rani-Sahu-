
'use client';

import { useEffect, useState } from 'react';
import { useUser } from '@/firebase/auth/use-user';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { doc, setDoc, getFirestore, onSnapshot } from 'firebase/firestore';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import Image from 'next/image';

export default function AdminAboutPage() {
  const { user, loading: userLoading } = useUser();
  const [name, setName] = useState('');
  const [heroTitle, setHeroTitle] = useState('');
  const [heroDescription, setHeroDescription] = useState('');
  const [bio, setBio] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loadingData, setLoadingData] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();
  const db = getFirestore();

  useEffect(() => {
    if (user) {
      setLoadingData(true);
      const userDocRef = doc(db, 'users', user.uid);
      const unsubscribe = onSnapshot(userDocRef, (doc) => {
        if (doc.exists()) {
          const data = doc.data();
          setName(data.name || 'Raghab');
          setHeroTitle(data.heroTitle || 'Web Developer');
          setHeroDescription(data.heroDescription || 'Crafting modern digital experiences...');
          setBio(data.bio || '');
          setImageUrl(data.imageUrl || '');
        } else {
          setName('Raghab');
          setHeroTitle('Web Developer');
          setHeroDescription('Crafting modern digital experiences...');
        }
        setLoadingData(false);
      }, (error) => {
        console.error("Error fetching user data:", error);
        toast({ variant: 'destructive', title: 'Error', description: 'Could not fetch your data.' });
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
      const userDocRef = doc(db, 'users', user.uid);
      await setDoc(userDocRef, { name, heroTitle, heroDescription, bio, imageUrl }, { merge: true });
      toast({
        title: 'Success!',
        description: 'Your information has been updated successfully.',
      });
    } catch (error) {
      console.error('Error saving user data:', error);
      toast({
        variant: 'destructive',
        title: 'Uh oh!',
        description: 'Something went wrong while saving your information.',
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
            <Skeleton className="h-16 w-full" />
          </div>
           <div className="space-y-2">
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-24 w-full" />
          </div>
          <Skeleton className="h-10 w-24" />
        </CardContent>
      </Card>
    );
  }

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Manage General Information</CardTitle>
          <CardDescription>
            Update your personal details. This will be reflected across your public-facing site.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid w-full gap-1.5">
            <Label htmlFor="name">Display Name</Label>
            <Input
              id="name"
              placeholder="Your display name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="grid w-full gap-1.5">
            <Label htmlFor="heroTitle">Hero Title</Label>
            <Input
              id="heroTitle"
              placeholder="e.g. Web Developer"
              value={heroTitle}
              onChange={(e) => setHeroTitle(e.target.value)}
            />
          </div>
          <div className="grid w-full gap-1.5">
            <Label htmlFor="heroDescription">Hero Description</Label>
             <Textarea
              id="heroDescription"
              placeholder="A short, catchy description for your hero section..."
              value={heroDescription}
              onChange={(e) => setHeroDescription(e.target.value)}
              className="min-h-[100px]"
            />
          </div>
          <div className="grid w-full gap-1.5">
            <Label htmlFor="bio">Your Bio</Label>
            <Textarea
              id="bio"
              placeholder="Tell everyone a little bit about yourself..."
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="min-h-[150px]"
            />
          </div>
           <div className="grid w-full gap-1.5">
            <Label htmlFor="imageUrl">Profile Image URL</Label>
            <Input
              id="imageUrl"
              placeholder="https://example.com/your-image.png"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
            />
             {imageUrl && (
              <div className="mt-4 flex justify-center">
                <div className="relative h-40 w-40 rounded-full border-4 border-muted overflow-hidden">
                  <Image src={imageUrl} alt="Profile preview" fill style={{ objectFit: 'cover' }} />
                </div>
              </div>
            )}
          </div>
          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
