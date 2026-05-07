import React from 'react';
import styles from './Button.module.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  href?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className,
  href,
  ...props 
}) => {
  const btnClass = `${styles.button} ${styles[variant]} ${className || ''}`;

  if (href) {
    return (
      <a href={href} className={btnClass}>
        {children}
      </a>
    );
  }

  return (
    <button className={btnClass} {...props}>
      {children}
    </button>
  );
};
