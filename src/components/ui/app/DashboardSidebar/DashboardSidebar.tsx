'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { styles } from './DashboardSidebar.styles';

export interface DashboardSidebarProps {
}

const navigation = [
  {
    name: 'Избранные товары',
    href: '/lk/favorites',
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    name: 'Личные данные',
    href: '/lk',
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
  {
    name: 'Настройки',
    href: '/lk/settings',
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  }
];

export function DashboardSidebar({  }: DashboardSidebarProps) {
   const pathname = usePathname();
  const slots = styles({
  });

  return (
    <nav className={slots.base()}>
      {navigation.map((item) => {
        const isActive = pathname === item.href;
        
        return (
          <a
            key={item.href}
            href={item.href}
            className={slots.navItem()}
          >
            <span className={slots.navIcon()}>{item.icon}</span>
            <span className={slots.navText()}>{item.name}</span>
          </a>
        );
      })}
    </nav>
  );
}