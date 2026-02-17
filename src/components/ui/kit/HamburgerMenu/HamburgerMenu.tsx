'use client';

import React from 'react';
import { useMenu } from '@/contexts/MenuContext';
import { styles } from './HamburgerMenu.styles';

export interface HamburgerMenuProps {
}

export function HamburgerMenu({}: HamburgerMenuProps) {
  const { isMenuOpen, toggleMenu } = useMenu();
  const slots = styles();

  return (
    <button
      className={slots.base()}
      onClick={toggleMenu}
      aria-label={isMenuOpen ? "Закрыть меню" : "Открыть меню"}
      aria-expanded={isMenuOpen}
      aria-controls="side-menu"
      type="button"
    >
      <span className={slots.line()}></span>
      <span className={slots.line()}></span>
      <span className={slots.line()}></span>
    </button>
  );
}