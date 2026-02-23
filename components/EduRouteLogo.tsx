import React from 'react';
import { GraduationCap, Route } from 'lucide-react';

interface LogoProps {
  className?: string;
  iconColor?: string;
  textColor?: string;
}

export const EduRouteLogo: React.FC<LogoProps> = ({ 
  className = "", 
  iconColor = "text-yellow-500", 
  textColor = "text-slate-900" 
}) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative">
        <div className={`p-2 rounded-xl bg-slate-900 shadow-md ${iconColor === 'text-white' ? 'bg-opacity-20 backdrop-blur' : ''}`}>
           <Route className={`h-6 w-6 ${iconColor}`} />
        </div>
        <div className="absolute -top-1.5 -right-1.5 bg-yellow-500 rounded-full p-0.5 border-2 border-white">
            <GraduationCap size={10} className="text-slate-900" />
        </div>
      </div>
      <div className="flex flex-col">
        <span className={`font-bold text-lg leading-none tracking-tight ${textColor}`}>EduRoute</span>
        <span className={`text-[0.65rem] font-medium tracking-widest uppercase opacity-70 ${textColor}`}>Kenya</span>
      </div>
    </div>
  );
};
