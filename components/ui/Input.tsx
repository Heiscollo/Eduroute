import React from 'react';
import { LucideIcon } from 'lucide-react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: LucideIcon;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, icon: Icon, error, className = '', ...props }) => {
  return (
    <div className={`relative group ${className}`}>
      {/* Label */}
      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 group-focus-within:text-yellow-600 transition-colors">
        {label}
      </label>
      
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-yellow-500 transition-colors">
            <Icon size={20} />
          </div>
        )}
        
        <input
          className={`
            block w-full bg-slate-50 text-slate-900 font-medium text-sm
            ${Icon ? 'pl-10 pr-4' : 'px-4'} py-3
            rounded-t-lg border-b-2 border-slate-200
            focus:outline-none focus:bg-white focus:border-yellow-500
            transition-all duration-300 placeholder-transparent
            ${error ? 'border-red-500 focus:border-red-500 bg-red-50' : ''}
          `}
          placeholder={label} // Needed for floating label logic if we used it, but here just accessibility
          {...props}
        />
        
        {/* Animated bottom highlight (redundant with border-b but adds a nice glow effect logic if expanded) */}
        <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-yellow-400 transition-all duration-300 group-focus-within:w-full"></div>
      </div>

      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
};
