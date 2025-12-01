"use client";

import { icons, LucideProps } from "lucide-react";
import { cn } from "@/lib/utils";

interface DynamicIconProps extends LucideProps {
  name?: string;
}

// Helper to convert skill name to a potential Lucide icon name (e.g., "Next.js" -> "Nextjs")
const toPascalCase = (str: string) => {
    return str
      .replace(/[^a-zA-Z0-9]+(.)?/g, (match, chr) => chr ? chr.toUpperCase() : '')
      .replace(/^./, (match) => match.toUpperCase());
};

export const DynamicIcon = ({ name, className, ...props }: DynamicIconProps) => {
  const iconName = name ? toPascalCase(name) : undefined;
  
  if (!iconName || !(iconName in icons)) {
    // Return a default or placeholder icon if the name is invalid
    const FallbackIcon = icons["Component"];
    return <FallbackIcon className={cn("h-4 w-4", className)} {...props} />;
  }

  const LucideIcon = icons[iconName as keyof typeof icons];

  return <LucideIcon className={cn("h-4 w-4", className)} {...props} />;
};
