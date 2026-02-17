'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { useTranslations } from 'next-intl';

import { styles } from './Menu.styles';

export type LinkItem = {
  label: string;
  name: string;
  url: string;
}

export interface MenuProps {
  links: LinkItem[];
  direction?: 'horizontal' | 'vertical';
  onLinkClick?: () => void;
  className?: string;
}

export function Menu({
  links, 
  direction = 'horizontal', 
  onLinkClick,
  className
}: MenuProps) {

  const pathname = usePathname();
  const slots = styles({ direction });

  const isActive = (url: string) => {
    if (url === '/') {
      return pathname === url;
    }
    return pathname.startsWith(url);
  };

  const t = useTranslations('menu');

  return (
    <nav className={slots.base({ className })}>
      {links.map((link, index) => (
        <Link
          key={`${link.url}-${index}`}
          href={link.url}
          className={slots.link({ 
            active: isActive(link.url),
            direction 
          })}
          onClick={onLinkClick}
        >
          {t(link.name)}
        </Link>
      ))}
    </nav>
  );
}