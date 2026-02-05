
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'success';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-black transition-all rounded-xl focus:outline-none focus:ring-4 disabled:opacity-30 disabled:cursor-not-allowed active:scale-95';
  
  const isDark = document.body.parentElement?.querySelector('.bg-zinc-950') !== null;

  const variants = {
    primary: 'bg-blue-500 text-white hover:bg-blue-600 focus:ring-blue-500/20',
    secondary: isDark 
      ? 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:bg-zinc-800 focus:ring-zinc-800' 
      : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 focus:ring-gray-300',
    success: 'bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-500/20',
    danger: 'bg-rose-600 text-white hover:bg-rose-700 focus:ring-rose-500/20',
    ghost: 'bg-transparent text-gray-500 hover:bg-gray-100'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-4 text-base'
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
