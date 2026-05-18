import React from 'react';
import { Layers } from 'lucide-react';

export function Logo({ className = "", iconSize = "w-5 h-5", boxSize = "w-8 h-8", theme = "light" }: { className?: string, iconSize?: string, boxSize?: string, theme?: "light" | "dark" }) {
  const isDark = theme === "dark";
  
  return (
    <div className={`flex items-center gap-1.5 sm:gap-2 font-logo text-2xl tracking-tighter ${className}`}>
      <div className={`${boxSize} ${isDark ? 'bg-white' : 'bg-[#0a2540]'} rounded flex items-center justify-center shadow-sm shrink-0`}>
        <Layers className={`${iconSize} ${isDark ? 'text-[#0a2540]' : 'text-white'}`} />
      </div>
      <span>
        <span className={`${isDark ? 'text-white' : 'text-[#0a2540]'} font-bold`}>Tahsil</span>
        <span className={`${isDark ? 'text-[#a39eff]' : 'text-[#635bff]'} font-medium`}>ora</span>
      </span>
    </div>
  );
}
