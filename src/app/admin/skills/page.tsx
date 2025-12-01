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
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';

type Skill = {
  id: string;
  name: string;
  level: number;
  description: string;
  icon: string;
  createdAt?: any;
};

export default function AdminSkillsPage() {
  const { user, loading: userLoading } = useUser();
  const [skills, setSkills] = useState<Skill[]>([]);
  const [newSkill, setNewSkill] = useState({ name: '', level: 50, description: '', icon: '' });
  const [loadingData, setLoadingData] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [isSaving, setIsSaving] = useState<string | null>(null);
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
    if (!skillsCollectionRef || !newSkill.name.trim()) return;
    setIsAdding(true);
    try {
      await addDoc(skillsCollectionRef, {
        name: newSkill.name,
        level: newSkill.level,
        description: newSkill.description,
        icon: newSkill.icon,
        createdAt: serverTimestamp(),
      });
      setNewSkill({ name: '', level: 50, description: '', icon: '' });
      toast({
        title: 'Skill Added',
        description: `"${newSkill.name}" has been added to your skills.`,
      });
    } catch (error) {
      console.error('Error adding skill:', error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not add new skill.' });
    } finally {
      setIsAdding(false);
    }
  };
  
  const handleSkillChange = (id: string, field: 'name' | 'level' | 'description' | 'icon', value: string | number) => {
    setSkills(skills => skills.map(skill => skill.id === id ? { ...skill, [field]: value } : skill));
  }

  const handleSaveSkill = async (id: string) => {
    if (!skillsCollectionRef) return;
    const skill = skills.find(s => s.id === id);
    if (!skill) return;

    setIsSaving(id);
    const docRef = doc(skillsCollectionRef, id);
    try {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { id: skillId, createdAt, ...dataToSave } = skill;
      await updateDoc(docRef, dataToSave);
      toast({
        title: 'Skill Updated',
        description: `The skill has been updated successfully.`
      });
    } catch (error) {
        console.error("Error updating skill:", error);
        toast({
            variant: "destructive",
            title: "Error",
            description: "Could not update the skill.",
        });
    } finally {
      setIsSaving(null);
    }
  }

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
        <p className="text-muted-foreground">Manage your technical skills and proficiency levels.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add New Skill</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAddSkill} className="space-y-4">
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                 <div className="space-y-2">
                    <Label htmlFor="new-skill-name">Skill Name</Label>
                    <Input
                        id="new-skill-name"
                        placeholder="e.g., React"
                        value={newSkill.name}
                        onChange={(e) => setNewSkill(prev => ({...prev, name: e.target.value}))}
                        disabled={isAdding}
                    />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="new-skill-icon">Icon Name</Label>
                    <Input
                        id="new-skill-icon"
                        placeholder="e.g., Figma (from lucide-react)"
                        value={newSkill.icon}
                        onChange={(e) => setNewSkill(prev => ({...prev, icon: e.target.value}))}
                        disabled={isAdding}
                    />
                </div>
                 <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="new-skill-description">Description</Label>
                    <Textarea
                        id="new-skill-description"
                        placeholder="e.g., Building dynamic user interfaces"
                        value={newSkill.description}
                        onChange={(e) => setNewSkill(prev => ({...prev, description: e.target.value}))}
                        disabled={isAdding}
                    />
                </div>
                <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="new-skill-level">Proficiency Level: {newSkill.level}%</Label>
                    <Slider
                        id="new-skill-level"
                        min={0}
                        max={100}
                        step={1}
                        value={[newSkill.level]}
                        onValueChange={(value) => setNewSkill(prev => ({ ...prev, level: value[0] }))}
                        disabled={isAdding}
                    />
                </div>
            </div>
            <Button type="submit" disabled={isAdding || !newSkill.name.trim()}>
              {isAdding ? 'Adding...' : <> <PlusCircle className="mr-2 h-4 w-4" /> Add Skill </>}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
            <CardTitle>Your Skills</CardTitle>
            <CardDescription>Edit skill details and proficiency, then save your changes.</CardDescription>
        </CardHeader>
        <CardContent>
            {loadingData ? (
                <div className="space-y-6">
                    {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-40 w-full" />)}
                </div>
            ) : skills.length === 0 ? (
                <p className="text-muted-foreground text-center">No skills added yet.</p>
            ) : (
                <ul className="space-y-4">
                    {skills.map((skill) => (
                        <li key={skill.id} className="rounded-md border bg-secondary/50 p-4 space-y-4">
                           <div className="space-y-4">
                               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor={`skill-name-${skill.id}`}>Skill Name</Label>
                                    <Input
                                        id={`skill-name-${skill.id}`}
                                        value={skill.name}
                                        onChange={(e) => handleSkillChange(skill.id, 'name', e.target.value)}
                                    />
                               </div>
                               <div className="space-y-2">
                                    <Label htmlFor={`skill-icon-${skill.id}`}>Icon Name</Label>
                                    <Input
                                        id={`skill-icon-${skill.id}`}
                                        value={skill.icon || ''}
                                        onChange={(e) => handleSkillChange(skill.id, 'icon', e.target.value)}
                                    />
                               </div>
                               </div>
                               <div className="space-y-2">
                                    <Label htmlFor={`skill-description-${skill.id}`}>Description</Label>
                                    <Textarea
                                        id={`skill-description-${skill.id}`}
                                        value={skill.description}
                                        onChange={(e) => handleSkillChange(skill.id, 'description', e.target.value)}
                                    />
                               </div>
                                <div className="space-y-2">
                                    <Label>Proficiency: {skill.level}%</Label>
                                    <Slider
                                        value={[skill.level]}
                                        onValueChange={(value) => handleSkillChange(skill.id, 'level', value[0])}
                                        max={100}
                                        step={1}
                                    />
                                </div>
                           </div>
                           <div className='flex justify-between items-center'>
                                <Button onClick={() => handleSaveSkill(skill.id)} disabled={isSaving === skill.id} size="sm">
                                    {isSaving === skill.id ? 'Saving...' : 'Save Skill'}
                                </Button>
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
                           </div>
                        </li>
                    ))}
                </ul>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
