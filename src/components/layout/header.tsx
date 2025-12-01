"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, User, Star, Heart, Briefcase, Mail, FileText, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';

const navLinks = [
  { href: '#home', label: 'Home', icon: User },
  { href: '#about', label: 'About', icon: Star },
  { href: '#experience', label: 'Experience', icon: FileText },
  { href: '#skills', label: 'Skills', icon: Heart },
  { href: '#projects', label: 'Projects', icon: Briefcase },
  { href: '#certificates', label: 'Certificates', icon: Award },
  { href: '#contact', label: 'Contact', icon: Mail },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSheetOpen, setSheetOpen] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeSheet = () => setSheetOpen(false);

  const NavContent = () => (
    <nav className={cn("flex items-center gap-2", isMobile && "flex-col items-start gap-4")}>
      {navLinks.map((link) => (
        <Button key={link.href} variant="ghost" size="icon" asChild>
        <Link
          href={link.href}
          onClick={closeSheet}
          aria-label={link.label}
          className="text-sm font-medium transition-colors text-foreground/80 hover:text-primary"
        >
          <link.icon className="h-5 w-5" />
        </Link>
        </Button>
      ))}
    </nav>
  );

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isMobile ? 'bg-background/95 backdrop-blur-sm' : 'bg-transparent',
        isScrolled && !isMobile ? 'border-b border-border/40 bg-background/95 backdrop-blur-sm' : ''
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-center px-4 md:px-6">
        {isMobile ? (
            <div className="flex w-full justify-end">
                <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
                    <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <Menu className="h-6 w-6" />
                        <span className="sr-only">Open navigation menu</span>
                    </Button>
                    </SheetTrigger>
                    <SheetContent side="right" className="w-[280px] p-6">
                    <div className="flex flex-col gap-8">
                        <NavContent />
                    </div>
                    </SheetContent>
                </Sheet>
            </div>
        ) : (
          <div className='flex justify-center items-center w-full'>
            <NavContent />
          </div>
        )}
      </div>
    </header>
  );
}
