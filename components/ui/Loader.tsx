import React from 'react';

interface LoaderProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  fullScreen?: boolean;
}

export const Loader: React.FC<LoaderProps> = ({ 
  className = '', 
  size = 'md', 
  color = '#eab308', // Default yellow-500
  fullScreen = false
}) => {
  
  const scale = size === 'sm' ? 0.5 : size === 'lg' ? 1.5 : 1;
  const style = { 
    '--uib-color': color,
    transform: `scale(${scale})`
  } as React.CSSProperties;

  const LoaderElement = (
    <div className={`three-body ${className}`} style={style}>
        <div className="three-body__dot"></div>
        <div className="three-body__dot"></div>
        <div className="three-body__dot"></div>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-slate-50/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
        {LoaderElement}
        <p className="mt-4 text-slate-500 font-medium animate-pulse">Loading...</p>
      </div>
    );
  }

  return LoaderElement;
};
