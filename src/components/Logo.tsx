import React from 'react';
import { cn } from '../lib/utils';

interface LogoProps {
  className?: string;
  size?: number;
}

export default function Logo({ className, size = 32 }: LogoProps) {
  return (
    <div className={cn("relative flex items-center justify-center", className)} style={{ width: size, height: size }}>
      <svg 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className="w-full h-full"
      >
        {/* Geometric Wolf Head */}
        <path d="M12 3L4 9L5 15L12 21L19 15L20 9L12 3Z" className="fill-primary/20" />
        <path d="M12 3L8 8M12 3L16 8" />
        <path d="M4 9L8 8M20 9L16 8" />
        <path d="M8 8L12 12L16 8" />
        <path d="M5 15L8 14L12 16L16 14L19 15" />
        <path d="M12 16V21" />
        <path d="M8 14L7 18L12 21L17 18L16 14" />
        {/* Eyes */}
        <path d="M9 10L10 11" strokeWidth="2.5" className="text-danger" />
        <path d="M15 10L14 11" strokeWidth="2.5" className="text-danger" />
      </svg>
    </div>
  );
}
