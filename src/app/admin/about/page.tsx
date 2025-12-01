'use client';

import { useEffect, useState } from 'react';
import { useUser } from '@/firebase/auth/use-user';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { doc, getDoc, setDoc, getFirestore } from 'firebase/firestore';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminAboutPage() {
  const { user, loading: userLoading } = useUser();
  const [bio, setBio] = useState('');
  const [loadingData, setLoadingData] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();
  const db = getFirestore();

  useEffect(() => {
    if (user) {
      const fetchBio = async () => {
        setLoadingData(true);
        const userDocRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          setBio(userDoc.data().bio || '');
        }
        setLoadingData(false);
      };
      fetchBio();
    }
  }, [user, db]);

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
      await setDoc(userDocRef, { bio }, { merge: true });
      toast({
        title: 'Success!',
        description: 'Your bio has been updated successfully.',
      });
    } catch (error) {
      console.error('Error saving bio:', error);
      toast({
        variant: 'destructive',
        title: 'Uh oh!',
        description: 'Something went wrong while saving your bio.',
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
        <CardContent className="space-y-4">
          <Skeleton className="h-6 w-1/4" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-10 w-24" />
        </CardContent>
      </Card>
    );
  }

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Manage About Section</CardTitle>
          <CardDescription>
            Update the content for your &quot;About Me&quot; section here. This will be reflected on your public-facing page.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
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
          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
