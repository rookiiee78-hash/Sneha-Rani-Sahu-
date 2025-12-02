
'use client';

import { useUser } from '@/firebase/auth/use-user';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
  SidebarGroup,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
import { getAuth, signOut } from 'firebase/auth';
import {
  Briefcase,
  Home,
  LayoutDashboard,
  LogOut,
  User as UserIcon,
  Book,
  Star,
  MessageSquare,
  PenSquare,
  Award,
} from 'lucide-react';
import Link from 'next/link';
import { useIsMobile } from '@/hooks/use-mobile';
import { Skeleton } from '@/components/ui/skeleton';

function AdminSkeleton() {
    const isMobile = useIsMobile();
    return (
        <div className="flex h-screen w-full">
            {!isMobile && (
                <div className="w-64 border-r p-4">
                    <Skeleton className="h-10 w-3/4 mb-8" />
                    <div className="space-y-4">
                        <Skeleton className="h-8 w-full" />
                        <Skeleton className="h-8 w-full" />
                        <Skeleton className="h-8 w-full" />
                        <Skeleton className="h-8 w-full" />
                    </div>
                </div>
            )}
            <div className="flex-1 p-8">
                <Skeleton className="h-12 w-1/4 mb-8" />
                <Skeleton className="h-64 w-full" />
            </div>
        </div>
    );
}


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useUser();
  const router = useRouter();
  const isMobile = useIsMobile();
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  useEffect(() => {
    // The middleware now handles redirection, but we still might want to
    // show a loading state or handle client-side-only logic here.
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  const handleSignOut = async () => {
    const auth = getAuth();
    await signOut(auth);
    router.push('/login');
  };
  
  if (loading || !user) {
    return <AdminSkeleton />;
  }

  const sidebarContent = (
      <>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <LayoutDashboard className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-semibold group-data-[collapsible=icon]:hidden">
              Admin Panel
            </h2>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton href="/admin" asChild isActive={isActive('/admin')}>
                <Link href="/admin">
                  <LayoutDashboard />
                  Dashboard
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/" asChild>
                <Link href="/">
                  <Home />
                  Public Site
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          
          <SidebarGroup>
            <SidebarGroupLabel>Content</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton href="/admin/about" asChild isActive={isActive('/admin/about')}>
                    <Link href="/admin/about"><UserIcon/>About</Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/admin/experience" asChild isActive={isActive('/admin/experience')}>
                    <Link href="/admin/experience"><PenSquare/>Experience</Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/admin/skills" asChild isActive={isActive('/admin/skills')}>
                   <Link href="/admin/skills"><Star/>Skills</Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/admin/projects" asChild isActive={isActive('/admin/projects')}>
                    <Link href="/admin/projects"><Briefcase/>Projects</Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
               <SidebarMenuItem>
                <SidebarMenuButton href="/admin/certificates" asChild isActive={isActive('/admin/certificates')}>
                    <Link href="/admin/certificates"><Award/>Certificates</Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
               <SidebarMenuItem>
                <SidebarMenuButton href="/admin/contact" asChild isActive={isActive('/admin/contact')}>
                    <Link href="/admin/contact"><MessageSquare/>Contact</Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarHeader className="mt-auto">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={handleSignOut}>
                <LogOut />
                Sign Out
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
      </>
  );

  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
          <Sidebar side="left" collapsible="icon">
              {sidebarContent}
          </Sidebar>
          <SidebarInset>
            <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-6">
                <SidebarTrigger className='md:hidden' />
                <div className="w-full flex-1">
                </div>
            </header>
            <main className="flex-1 p-4 md:p-8 bg-secondary/50">
              {children}
            </main>
          </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
