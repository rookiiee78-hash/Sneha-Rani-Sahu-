
'use client';

import { useEffect, useState, useMemo } from 'react';
import { useUser } from '@/firebase/auth/use-user';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  getFirestore,
  serverTimestamp,
  query,
  orderBy,
} from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { PlusCircle, Trash2 } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Textarea } from '@/components/ui/textarea';

type Experience = {
  id: string;
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
  createdAt?: any;
};

const emptyExperience: Omit<Experience, 'id' | 'createdAt'> = {
  title: '',
  company: '',
  startDate: '',
  endDate: '',
  description: '',
};

export default function AdminExperiencePage() {
  const { user, loading: userLoading } = useUser();
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [isSaving, setIsSaving] = useState<string | null>(null);
  const { toast } = useToast();
  const db = getFirestore();

  const experiencesCollectionRef = useMemo(() => {
    if (!user) return null;
    return collection(db, 'users', user.uid, 'experiences');
  }, [db, user]);

  useEffect(() => {
    if (experiencesCollectionRef) {
      const q = query(experiencesCollectionRef, orderBy('createdAt', 'desc'));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const expData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Experience));
        setExperiences(expData);
        setLoadingData(false);
      }, (error) => {
        console.error("Error fetching experiences:", error);
        toast({ variant: 'destructive', title: 'Error', description: 'Could not fetch experiences.' });
        setLoadingData(false);
      });
      return () => unsubscribe();
    } else if (!userLoading) {
      setExperiences([]);
      setLoadingData(false);
    }
  }, [experiencesCollectionRef, userLoading, toast]);

  const handleAddExperience = async () => {
    if (!experiencesCollectionRef) return;
    try {
      await addDoc(experiencesCollectionRef, {
        ...emptyExperience,
        createdAt: serverTimestamp(),
      });
      toast({
        title: 'New Experience Added',
        description: 'A new blank experience has been created. You can edit it now.',
      });
    } catch (error) {
      console.error('Error adding experience:', error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not add new experience.' });
    }
  };

  const handleExperienceChange = (id: string, field: keyof Omit<Experience, 'id' | 'createdAt'>, value: string) => {
    setExperiences(exps => exps.map(exp => exp.id === id ? { ...exp, [field]: value } : exp));
  };

  const handleSaveExperience = async (id: string) => {
    if (!experiencesCollectionRef) return;
    setIsSaving(id);
    const experience = experiences.find(exp => exp.id === id);
    if (!experience) return;
    
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { id: expId, createdAt, ...dataToSave } = experience;
    const docRef = doc(experiencesCollectionRef, id);

    try {
      await updateDoc(docRef, dataToSave);
      toast({ title: 'Success!', description: `Experience "${experience.title}" has been updated.` });
    } catch (error) {
      console.error('Error saving experience:', error);
      toast({ variant: 'destructive', title: 'Uh oh!', description: 'Something went wrong while saving.' });
    } finally {
      setIsSaving(null);
    }
  };

  const handleDeleteExperience = async (id: string) => {
    if (!experiencesCollectionRef) return;
    const docRef = doc(experiencesCollectionRef, id);
    try {
      await deleteDoc(docRef);
      toast({ title: 'Experience Deleted', description: 'The experience entry has been removed.' });
    } catch (error) {
      console.error('Error deleting experience:', error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not delete experience.' });
    }
  };
  
  if (userLoading) {
    return <Skeleton className="h-96 w-full" />
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold">Work Experience</h1>
            <p className="text-muted-foreground">Manage your professional timeline.</p>
        </div>
        <Button onClick={handleAddExperience}><PlusCircle className="mr-2 h-4 w-4" /> Add Experience</Button>
      </div>
      
      {loadingData && (
        <div className="space-y-6">
          {[...Array(2)].map((_, i) => <Skeleton key={i} className="h-64 w-full" />)}
        </div>
      )}
      
      {!loadingData && experiences.length === 0 ? (
        <Card className="text-center py-12">
            <CardHeader>
                <CardTitle>No Experience Yet</CardTitle>
                <CardDescription>Click "Add Experience" to get started.</CardDescription>
            </CardHeader>
        </Card>
      ) : (
        <div className="space-y-6">
          {experiences.map((exp) => (
            <Card key={exp.id}>
              <CardHeader className="flex flex-row items-start justify-between">
                <CardTitle className="text-lg">Edit Experience</CardTitle>
                 <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive hover:bg-destructive/10">
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete this experience entry.
                        </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDeleteExperience(exp.id)} className="bg-destructive hover:bg-destructive/90">
                            Delete
                        </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <Label htmlFor={`title-${exp.id}`}>Job Title</Label>
                        <Input id={`title-${exp.id}`} value={exp.title} onChange={(e) => handleExperienceChange(exp.id, 'title', e.target.value)} />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor={`company-${exp.id}`}>Company</Label>
                        <Input id={`company-${exp.id}`} value={exp.company} onChange={(e) => handleExperienceChange(exp.id, 'company', e.target.value)} />
                    </div>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <Label htmlFor={`startDate-${exp.id}`}>Start Date</Label>
                        <Input id={`startDate-${exp.id}`} placeholder="e.g., Jan 2022" value={exp.startDate} onChange={(e) => handleExperienceChange(exp.id, 'startDate', e.target.value)} />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor={`endDate-${exp.id}`}>End Date</Label>
                        <Input id={`endDate-${exp.id}`} placeholder="e.g., Present" value={exp.endDate} onChange={(e) => handleExperienceChange(exp.id, 'endDate', e.target.value)} />
                    </div>
                </div>
                 <div className="space-y-1">
                  <Label htmlFor={`description-${exp.id}`}>Description</Label>
                  <Textarea id={`description-${exp.id}`} value={exp.description} onChange={(e) => handleExperienceChange(exp.id, 'description', e.target.value)} placeholder="Describe your role and responsibilities..."/>
                </div>

                <Button onClick={() => handleSaveExperience(exp.id)} disabled={isSaving === exp.id} className="w-full">
                    {isSaving === exp.id ? 'Saving...' : 'Save Changes'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
