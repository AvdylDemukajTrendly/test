import React from 'react';
import { motion } from 'framer-motion';
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}
export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  className = '',
  type = 'button'
}: ButtonProps) => {
  const baseClasses = 'inline-flex items-center justify-center rounded-none font-medium transition-all border-b-2';
  const variantClasses = {
    primary: 'bg-[#c87145] text-white hover:bg-[#b05a35] border-[#e3d3ba]',
    secondary: 'bg-[#1c1814] text-[#e3d3ba] hover:bg-[#2c2520] border-[#c87145]',
    outline: 'border-2 border-[#e3d3ba] text-[#e3d3ba] hover:bg-[#e3d3ba] hover:bg-opacity-10 hover:text-white'
  };
  const sizeClasses = {
    sm: 'text-sm px-4 py-1.5',
    md: 'text-base px-6 py-2.5',
    lg: 'text-lg px-8 py-3.5'
  };
  return <motion.button type={type} onClick={onClick} className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`} whileHover={{
    scale: 1.03,
    transition: {
      duration: 0.2
    }
  }} whileTap={{
    scale: 0.98
  }} transition={{
    type: 'spring',
    stiffness: 400,
    damping: 17
  }}>
      {children}
    </motion.button>;
};