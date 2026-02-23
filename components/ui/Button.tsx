import React from 'react';
import { Loader } from './Loader';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline' | 'brand';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  isLoading, 
  className = '', 
  disabled,
  ...props 
}) => {
  
  const baseStyles = "relative inline-flex items-center justify-center rounded-xl font-bold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-95 overflow-hidden group";
  
  const variants = {
    // Primary Action (Green) - Shine effect added
    primary: "bg-gradient-to-br from-green-600 to-green-800 text-white shadow-lg shadow-green-700/30 hover:shadow-green-700/50 hover:to-green-700",
    
    // Branding/Trust (Yellow) - Shine effect added
    brand: "bg-gradient-to-br from-yellow-400 to-yellow-500 text-slate-900 shadow-lg shadow-yellow-500/30 hover:shadow-yellow-500/50 hover:to-yellow-400",
    
    // Secondary/Neutral
    secondary: "bg-slate-800 text-white hover:bg-slate-900 shadow-md",
    
    // Danger/Error
    danger: "bg-gradient-to-br from-red-600 to-red-700 text-white hover:to-red-600 shadow-md shadow-red-600/30",
    
    // Ghost
    ghost: "hover:bg-slate-100 text-slate-700 hover:text-slate-900",
    
    // Outline
    outline: "border-2 border-slate-300 bg-transparent hover:border-slate-400 text-slate-700 hover:bg-slate-50"
  };

  const sizes = {
    sm: "h-9 px-4 text-xs",
    md: "h-12 px-6 text-sm",
    lg: "h-14 px-8 text-base",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {/* Shine Effect Overlay */}
      {['primary', 'brand', 'danger'].includes(variant) && !disabled && !isLoading && (
        <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-10 w-full h-full skew-x-12 group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
      )}

      {isLoading ? (
        <Loader size="sm" color={variant === 'brand' ? '#0f172a' : '#ffffff'} className="mr-2" />
      ) : null}
      
      <span className="relative z-0 flex items-center">{children}</span>
    </button>
  );
};
