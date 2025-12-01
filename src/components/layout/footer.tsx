import React from 'react';
import { Moon } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/40 bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto py-6 px-4 md:px-6 flex justify-between items-center">
        <p className="text-center text-sm text-muted-foreground">
          &copy; {currentYear} Raghab. All rights reserved.
        </p>
        <div className="flex items-center gap-2">
            <Moon className="h-5 w-5 text-muted-foreground" />
        </div>
      </div>
    </footer>
  );
}
