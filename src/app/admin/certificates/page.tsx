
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
import { Link, PlusCircle, Trash2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import Image from 'next/image';

type Certificate = {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: 'Technical' | 'Soft Skill' | 'Award';
  imageUrl: string;
  createdAt?: any;
};

const emptyCertificate: Omit<Certificate, 'id' | 'createdAt'> = {
  title: '',
  issuer: '',
  year: new Date().getFullYear().toString(),
  category: 'Technical',
  imageUrl: '',
};

export default function AdminCertificatesPage() {
  const { user, loading: userLoading } = useUser();
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [urlInputs, setUrlInputs] = useState<Record<string, string>>({});
  const [loadingData, setLoadingData] = useState(true);
  const [isSaving, setIsSaving] = useState<string | null>(null);
  const { toast } = useToast();
  const db = getFirestore();

  const certificatesCollectionRef = useMemo(() => {
    if (!user) return null;
    return collection(db, 'users', user.uid, 'certificates');
  }, [db, user]);

  useEffect(() => {
    if (certificatesCollectionRef) {
      const q = query(certificatesCollectionRef, orderBy('createdAt', 'desc'));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const certsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Certificate));
        setCertificates(certsData);
        
        const initialInputs: Record<string, string> = {};
        certsData.forEach(cert => {
            initialInputs[cert.id] = cert.imageUrl || '';
        });
        setUrlInputs(initialInputs);
        setLoadingData(false);
      }, (error) => {
        console.error("Error fetching certificates:", error);
        toast({ variant: 'destructive', title: 'Error', description: 'Could not fetch certificates.' });
        setLoadingData(false);
      });
      return () => unsubscribe();
    } else if (!userLoading) {
        setCertificates([]);
        setLoadingData(false);
    }
  }, [certificatesCollectionRef, userLoading, toast]);

  const handleAddCertificate = async () => {
    if (!certificatesCollectionRef) return;
    try {
      const newDocRef = await addDoc(certificatesCollectionRef, {
        ...emptyCertificate,
        createdAt: serverTimestamp(),
      });
       setUrlInputs(prev => ({ ...prev, [newDocRef.id]: '' }));
      toast({
        title: 'New Certificate Added',
        description: 'A new blank certificate has been created. You can edit it now.',
      });
    } catch (error) {
      console.error('Error adding certificate:', error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not add new certificate.' });
    }
  };

  const handleCertificateChange = (id: string, field: keyof Omit<Certificate, 'id' | 'imageUrl' | 'createdAt'>, value: string) => {
    setCertificates(certs => certs.map(cert => cert.id === id ? { ...cert, [field]: value } : cert));
  };
  
  const handleUrlInputChange = (id: string, value: string) => {
    setUrlInputs(prev => ({ ...prev, [id]: value }));
  };

  const handleSetUrl = (id: string) => {
    const newUrl = urlInputs[id] || '';
    setCertificates(certs => certs.map(cert => cert.id === id ? { ...cert, imageUrl: newUrl } : cert));
  };
  
  const handleSaveCertificate = async (id: string) => {
    if (!certificatesCollectionRef) return;
    setIsSaving(id);
    const certificate = certificates.find(cert => cert.id === id);
    if (!certificate) return;
    
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { id: certId, createdAt, ...dataToSave } = certificate;
    const docRef = doc(certificatesCollectionRef, id);

    try {
      await updateDoc(docRef, dataToSave);
      toast({ title: 'Success!', description: `Certificate "${certificate.title}" has been updated.` });
    } catch (error) {
      console.error('Error saving certificate:', error);
      toast({ variant: 'destructive', title: 'Uh oh!', description: 'Something went wrong while saving.' });
    } finally {
      setIsSaving(null);
    }
  };

  const handleDeleteCertificate = async (id: string) => {
    if (!certificatesCollectionRef) return;
    const docRef = doc(certificatesCollectionRef, id);
    try {
      await deleteDoc(docRef);
      toast({ title: 'Certificate Deleted', description: 'The certificate has been removed.' });
    } catch (error) {
      console.error('Error deleting certificate:', error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not delete certificate.' });
    }
  };
  
  if (userLoading) {
    return <Skeleton className="h-96 w-full" />
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold">Certificates</h1>
            <p className="text-muted-foreground">Manage your certificates and achievements.</p>
        </div>
        <Button onClick={handleAddCertificate}><PlusCircle className="mr-2 h-4 w-4" /> Add Certificate</Button>
      </div>
      
      {loadingData && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-[500px] w-full" />)}
        </div>
      )}
      
      {!loadingData && certificates.length === 0 ? (
        <Card className="text-center py-12">
            <CardHeader>
                <CardTitle>No Certificates Yet</CardTitle>
                <CardDescription>Click "Add Certificate" to get started.</CardDescription>
            </CardHeader>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {certificates.map((cert) => (
            <Card key={cert.id}>
              <CardHeader className="flex flex-row items-start justify-between">
                <CardTitle className="text-lg">Edit Certificate</CardTitle>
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
                            This action cannot be undone. This will permanently delete this certificate.
                        </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDeleteCertificate(cert.id)} className="bg-destructive hover:bg-destructive/90">
                            Delete
                        </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1">
                  <Label htmlFor={`title-${cert.id}`}>Title</Label>
                  <Input id={`title-${cert.id}`} value={cert.title} onChange={(e) => handleCertificateChange(cert.id, 'title', e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label htmlFor={`issuer-${cert.id}`}>Issuer</Label>
                  <Input id={`issuer-${cert.id}`} value={cert.issuer} onChange={(e) => handleCertificateChange(cert.id, 'issuer', e.target.value)} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                    <Label htmlFor={`year-${cert.id}`}>Year</Label>
                    <Input id={`year-${cert.id}`} value={cert.year} onChange={(e) => handleCertificateChange(cert.id, 'year', e.target.value)} />
                    </div>
                    <div className="space-y-1">
                    <Label htmlFor={`category-${cert.id}`}>Category</Label>
                    <Select value={cert.category} onValueChange={(value) => handleCertificateChange(cert.id, 'category', value as any)}>
                        <SelectTrigger id={`category-${cert.id}`}>
                        <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="Technical">Technical</SelectItem>
                        <SelectItem value="Soft Skill">Soft Skill</SelectItem>
                        <SelectItem value="Award">Award</SelectItem>
                        </SelectContent>
                    </Select>
                    </div>
                </div>
                <Card className="p-4 space-y-4">
                    <CardTitle className="text-md">Certificate Image</CardTitle>
                    {cert.imageUrl && (
                    <div className='relative h-48 w-full rounded-md border bg-muted/20 flex items-center justify-center overflow-hidden'>
                        <Image src={cert.imageUrl} alt={cert.title || "Certificate Preview"} fill style={{objectFit: "contain"}} className='p-2' />
                    </div>
                    )}
                    <div className="space-y-2">
                      <Label htmlFor={`imageUrl-${cert.id}`} className="flex items-center gap-2 text-muted-foreground">
                        <Link className="h-4 w-4" /> 
                        <span>Or upload from a URL</span>
                      </Label>
                      <div className="flex gap-2">
                        <Input id={`imageUrl-${cert.id}`} value={urlInputs[cert.id] || ''} placeholder="https://example.com/image.png" onChange={(e) => handleUrlInputChange(cert.id, e.target.value)} />
                        <Button variant="secondary" onClick={() => handleSetUrl(cert.id)}>Set URL</Button>
                      </div>
                    </div>
                </Card>

                <Button onClick={() => handleSaveCertificate(cert.id)} disabled={isSaving === cert.id} className="w-full">
                    {isSaving === cert.id ? 'Saving...' : 'Save Changes'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
