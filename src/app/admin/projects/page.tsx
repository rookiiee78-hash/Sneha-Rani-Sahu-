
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
import { Link as LinkIcon, PlusCircle, Trash2 } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Textarea } from '@/components/ui/textarea';
import Image from 'next/image';

type Project = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  link: string;
  createdAt?: any;
};

const emptyProject: Omit<Project, 'id' | 'createdAt'> = {
  title: '',
  description: '',
  imageUrl: '',
  link: '',
};

export default function AdminProjectsPage() {
  const { user, loading: userLoading } = useUser();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [isSaving, setIsSaving] = useState<string | null>(null);
  const { toast } = useToast();
  const db = getFirestore();

  const projectsCollectionRef = useMemo(() => {
    if (!user) return null;
    return collection(db, 'users', user.uid, 'projects');
  }, [db, user]);

  useEffect(() => {
    if (projectsCollectionRef) {
      const q = query(projectsCollectionRef, orderBy('createdAt', 'desc'));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const projectsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
        setProjects(projectsData);
        setLoadingData(false);
      }, (error) => {
        console.error("Error fetching projects:", error);
        toast({ variant: 'destructive', title: 'Error', description: 'Could not fetch projects.' });
        setLoadingData(false);
      });
      return () => unsubscribe();
    } else if (!userLoading) {
        setProjects([]);
        setLoadingData(false);
    }
  }, [projectsCollectionRef, userLoading, toast]);

  const handleAddProject = async () => {
    if (!projectsCollectionRef) return;
    try {
      await addDoc(projectsCollectionRef, {
        ...emptyProject,
        createdAt: serverTimestamp(),
      });
      toast({
        title: 'New Project Added',
        description: 'A new blank project has been created. You can edit it now.',
      });
    } catch (error) {
      console.error('Error adding project:', error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not add new project.' });
    }
  };

  const handleProjectChange = (id: string, field: keyof Omit<Project, 'id' | 'createdAt'>, value: string) => {
    setProjects(projs => projs.map(proj => proj.id === id ? { ...proj, [field]: value } : proj));
  };
  
  const handleSaveProject = async (id: string) => {
    if (!projectsCollectionRef) return;
    setIsSaving(id);
    const project = projects.find(proj => proj.id === id);
    if (!project) return;
    
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { id: projId, createdAt, ...dataToSave } = project;
    const docRef = doc(projectsCollectionRef, id);

    try {
      await updateDoc(docRef, dataToSave);
      toast({ title: 'Success!', description: `Project "${project.title}" has been updated.` });
    } catch (error) {
      console.error('Error saving project:', error);
      toast({ variant: 'destructive', title: 'Uh oh!', description: 'Something went wrong while saving.' });
    } finally {
      setIsSaving(null);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!projectsCollectionRef) return;
    const docRef = doc(projectsCollectionRef, id);
    try {
      await deleteDoc(docRef);
      toast({ title: 'Project Deleted', description: 'The project has been removed.' });
    } catch (error) {
      console.error('Error deleting project:', error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not delete project.' });
    }
  };
  
  if (userLoading) {
    return <Skeleton className="h-96 w-full" />
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold">Projects</h1>
            <p className="text-muted-foreground">Manage your project portfolio.</p>
        </div>
        <Button onClick={handleAddProject}><PlusCircle className="mr-2 h-4 w-4" /> Add Project</Button>
      </div>
      
      {loadingData && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-[480px] w-full" />)}
        </div>
      )}
      
      {!loadingData && projects.length === 0 ? (
        <Card className="text-center py-12">
            <CardHeader>
                <CardTitle>No Projects Yet</CardTitle>
                <CardDescription>Click "Add Project" to get started.</CardDescription>
            </CardHeader>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((proj) => (
            <Card key={proj.id}>
              <CardHeader className="flex flex-row items-start justify-between">
                <CardTitle className="text-lg">Edit Project</CardTitle>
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
                            This action cannot be undone. This will permanently delete this project.
                        </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDeleteProject(proj.id)} className="bg-destructive hover:bg-destructive/90">
                            Delete
                        </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1">
                  <Label htmlFor={`title-${proj.id}`}>Title</Label>
                  <Input id={`title-${proj.id}`} value={proj.title} onChange={(e) => handleProjectChange(proj.id, 'title', e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label htmlFor={`description-${proj.id}`}>Description</Label>
                  <Textarea id={`description-${proj.id}`} value={proj.description} onChange={(e) => handleProjectChange(proj.id, 'description', e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label htmlFor={`link-${proj.id}`}>Project Link</Label>
                  <Input id={`link-${proj.id}`} value={proj.link} placeholder="https://example.com" onChange={(e) => handleProjectChange(proj.id, 'link', e.target.value)} />
                </div>
                
                <Card className="p-4 space-y-2">
                    <CardTitle className="text-md">Project Image</CardTitle>
                    {proj.imageUrl && (
                        <div className='relative h-48 w-full rounded-md border bg-muted/20 flex items-center justify-center overflow-hidden'>
                            <Image src={proj.imageUrl} alt={proj.title || "Project Preview"} fill style={{objectFit: "cover"}} />
                        </div>
                    )}
                    <div className="space-y-1">
                      <Label htmlFor={`imageUrl-${proj.id}`} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <LinkIcon className="h-4 w-4" /> 
                        <span>Image URL</span>
                      </Label>
                      <Input id={`imageUrl-${proj.id}`} value={proj.imageUrl} placeholder="https://example.com/image.png" onChange={(e) => handleProjectChange(proj.id, 'imageUrl', e.target.value)} />
                    </div>
                </Card>

                <Button onClick={() => handleSaveProject(proj.id)} disabled={isSaving === proj.id} className="w-full">
                    {isSaving === proj.id ? 'Saving...' : 'Save Changes'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
