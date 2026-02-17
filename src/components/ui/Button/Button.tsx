'use client';

import React from 'react';
import { button } from './Button.styles';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  color?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  buttonClassName?: string;
  children: React.ReactNode;
}

export function Button({ color, size, children, buttonClassName, ...props }: ButtonProps) {
  return (
    <button className={button({ color, size, className: buttonClassName })} {...props}>
      {children}
    </button>
  );
}
