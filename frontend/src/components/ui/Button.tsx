import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  icon?: LucideIcon;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  icon: Icon,
  children,
  className = '',
  disabled,
  ...props
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-mono uppercase tracking-wider transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantClasses = {
    primary: 'bg-white/10 hover:bg-white/20 border border-white/20 text-white backdrop-blur-md',
    secondary: 'bg-zinc-900/40 hover:bg-zinc-800/60 border border-white/10 text-zinc-300 backdrop-blur-md',
    ghost: 'hover:bg-white/5 text-zinc-400 hover:text-white',
    danger: 'bg-red-950/40 hover:bg-red-900/60 border border-red-500/30 text-red-400 hover:text-red-300',
  };
  
  const sizeClasses = {
    sm: 'text-[10px] px-3 py-1.5 rounded-md',
    md: 'text-[11px] px-4 py-2 rounded-lg',
    lg: 'text-[12px] px-6 py-3 rounded-lg',
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {Icon && <Icon className="w-4 h-4 mr-2" />}
      {children}
    </button>
  );
};
