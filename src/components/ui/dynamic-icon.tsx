"use client";

import { icons, LucideProps } from "lucide-react";
import { cn } from "@/lib/utils";

interface DynamicIconProps extends LucideProps {
  name?: string;
}

export const DynamicIcon = ({ name, className, ...props }: DynamicIconProps) => {
  if (!name || !(name in icons)) {
    // Return a default or placeholder icon if the name is invalid
    const FallbackIcon = icons["Component"];
    return <FallbackIcon className={cn("h-4 w-4", className)} {...props} />;
  }

  const LucideIcon = icons[name as keyof typeof icons];

  return <LucideIcon className={cn("h-4 w-4", className)} {...props} />;
};
