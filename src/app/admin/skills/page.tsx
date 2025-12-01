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

type Skill = {
  id: string;
  name: string;
  createdAt?: any;
};

const emptySkill: Omit<Skill, 'id' | 'createdAt'> = {
  name: '',
};

export default function AdminSkillsPage() {
  const { user, loading: userLoading } = useUser();
  const [skills, setSkills] = useState<Skill[]>([]);
  const [newSkillName, setNewSkillName] = useState('');
  const [loadingData, setLoadingData] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const { toast } = useToast();
  const db = getFirestore();

  const skillsCollectionRef = useMemo(() => {
    if (!user) return null;
    return collection(db, 'users', user.uid, 'skills');
  }, [db, user]);

  useEffect(() => {
    if (skillsCollectionRef) {
      const q = query(skillsCollectionRef, orderBy('createdAt', 'desc'));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const skillsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Skill));
        setSkills(skillsData);
        setLoadingData(false);
      }, (error) => {
        console.error("Error fetching skills:", error);
        toast({ variant: 'destructive', title: 'Error', description: 'Could not fetch skills.' });
        setLoadingData(false);
      });
      return () => unsubscribe();
    } else if (!userLoading) {
      setLoadingData(false);
    }
  }, [skillsCollectionRef, userLoading, toast]);

  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!skillsCollectionRef || !newSkillName.trim()) return;
    setIsAdding(true);
    try {
      await addDoc(skillsCollectionRef, {
        name: newSkillName,
        createdAt: serverTimestamp(),
      });
      setNewSkillName('');
      toast({
        title: 'Skill Added',
        description: `"${newSkillName}" has been added to your skills.`,
      });
    } catch (error) {
      console.error('Error adding skill:', error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not add new skill.' });
    } finally {
      setIsAdding(false);
    }
  };

  const handleDeleteSkill = async (id: string) => {
    if (!skillsCollectionRef) return;
    const docRef = doc(skillsCollectionRef, id);
    try {
      await deleteDoc(docRef);
      toast({ title: 'Skill Deleted', description: 'The skill has been removed.' });
    } catch (error) {
      console.error('Error deleting skill:', error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not delete skill.' });
    }
  };

  if (userLoading) {
    return <Skeleton className="h-96 w-full" />;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Skills</h1>
        <p className="text-muted-foreground">Manage your technical skills.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add New Skill</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAddSkill} className="flex gap-4">
            <Input
              placeholder="e.g., React"
              value={newSkillName}
              onChange={(e) => setNewSkillName(e.target.value)}
              disabled={isAdding}
            />
            <Button type="submit" disabled={isAdding || !newSkillName.trim()}>
              {isAdding ? 'Adding...' : <> <PlusCircle className="mr-2 h-4 w-4" /> Add Skill </>}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
            <CardTitle>Your Skills</CardTitle>
            <CardDescription>The skills you have added.</CardDescription>
        </CardHeader>
        <CardContent>
            {loadingData ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {[...Array(8)].map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}
                </div>
            ) : skills.length === 0 ? (
                <p className="text-muted-foreground text-center">No skills added yet.</p>
            ) : (
                <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {skills.map((skill) => (
                        <li key={skill.id} className="flex items-center justify-between rounded-md border bg-secondary p-3">
                            <span className="font-medium">{skill.name}</span>
                             <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive hover:bg-destructive/10 h-8 w-8">
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This action cannot be undone. This will permanently delete the "{skill.name}" skill.
                                    </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleDeleteSkill(skill.id)} className="bg-destructive hover:bg-destructive/90">
                                        Delete
                                    </AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </li>
                    ))}
                </ul>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
