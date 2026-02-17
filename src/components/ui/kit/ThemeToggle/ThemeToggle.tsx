'use client';

import React from 'react';
import { useTheme } from '@/contexts/ThemeContext'
import { Sun, Moon } from 'lucide-react'
import { styles } from './ThemeToggle.styles';

export interface ThemeToggleProps {
}

export function ThemeToggle({ }: ThemeToggleProps) {
  const slots = styles();
  const { theme, toggleTheme } = useTheme()
  return (
    <button
      onClick={toggleTheme}
      className={slots.base()}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {theme === 'light' ? (
        <Moon className={slots.icon()} />
      ) : (
        <Sun className={slots.icon()} />
      )}
    </button>
  );
}
