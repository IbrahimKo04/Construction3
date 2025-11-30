import React from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'ghost';
  to?: string;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  to,
  onClick,
  className = '',
  type = 'button',
  fullWidth = false,
}) => {
  const baseStyles = "clickable inline-flex items-center justify-center px-6 py-4 text-sm font-bold uppercase tracking-widest transition-all duration-500 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group";
  
  const variants = {
    primary: "text-black bg-primary hover:bg-white hover:text-black shadow-[0_0_30px_rgba(245,158,11,0.3)] hover:shadow-[0_0_50px_rgba(255,255,255,0.5)]",
    outline: "text-primary border border-primary/50 hover:border-primary bg-transparent hover:bg-primary/10",
    ghost: "text-gray-400 hover:text-white hover:bg-white/5",
  };

  const widthClass = fullWidth ? 'w-full' : '';
  const combinedClasses = `${baseStyles} ${variants[variant]} ${widthClass} ${className}`;

  const Content = () => (
    <>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant === 'primary' && (
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 skew-y-12"></div>
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={combinedClasses}>
        <Content />
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedClasses}>
      <Content />
    </button>
  );
};

export default Button;