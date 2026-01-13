
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, User, Star, Briefcase, Mail, FileText, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';

export const navLinks = [
  { href: '#home', label: 'Home', icon: User },
  { href: '#about', label: 'About', icon: Star },
  { href: '#experience', label: 'Experience', icon: FileText },
  { href: '#skills', label: 'Skills', icon: Star },
  { href: '#projects', label: 'Projects', icon: Briefcase },
  { href: '#certificates', label: 'Certificates', icon: Award },
  { href: '#contact', label: 'Contact', icon: Mail },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSheetOpen, setSheetOpen] = useState(false);
  const isMobile = useIsMobile();
  const [activeLink, setActiveLink] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);

      const sections = navLinks.map(link => document.querySelector(link.href));
      let currentSection = '#home';
      sections.forEach(section => {
        if (section && window.scrollY >= (section as HTMLElement).offsetTop - 100) {
          currentSection = `#${section.id}`;
        }
      });
      setActiveLink(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); 

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeSheet = () => setSheetOpen(false);

  const NavContent = ({ isMobileLayout = false }: { isMobileLayout?: boolean }) => (
    <nav className={cn("flex items-center gap-1", isMobileLayout && "flex-col items-start gap-2")}>
      {navLinks.map((link) => (
        <Button key={link.href} variant="ghost" asChild>
        <Link
          href={link.href}
          onClick={closeSheet}
          data-active={activeLink === link.href}
          className={cn(
            "text-sm font-medium transition-colors text-foreground/70 hover:text-primary data-[active=true]:text-primary data-[active=true]:font-semibold",
            isMobileLayout ? "flex w-full items-center justify-start gap-2 rounded-md p-2 text-base" : "px-3 py-2"
          )}
        >
          {isMobileLayout && <link.icon className="h-5 w-5" />}
          <span>{link.label}</span>
        </Link>
        </Button>
      ))}
    </nav>
  );

  return (
    <header
      className={cn(
        'fixed top-0 z-50 w-full border-b transition-all duration-300',
        isScrolled ? 'border-border/40 bg-background/95 backdrop-blur-sm' : 'border-transparent'
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="#home" className="font-headline text-xl font-bold text-primary">
          Sneha
        </Link>

        {isMobile ? (
          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open navigation menu</span>
              </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] p-6">
                  <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                  <div className="mt-8 flex flex-col gap-4">
                     {navLinks.map((link) => (
                        <Button key={link.href} variant="ghost" asChild>
                        <Link
                        href={link.href}
                        onClick={closeSheet}
                        data-active={activeLink === link.href}
                        className="flex w-full items-center justify-start gap-2 rounded-md p-2 text-base text-foreground/70 data-[active=true]:text-primary data-[active=true]:font-semibold"
                        >
                        <link.icon className="h-5 w-5" />
                        <span>{link.label}</span>
                        </Link>
                        </Button>
                    ))}
                  </div>
              </SheetContent>
          </Sheet>
        ) : (
          <NavContent />
        )}
      </div>
    </header>
  );
}
