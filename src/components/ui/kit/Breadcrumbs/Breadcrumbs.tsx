// components/Breadcrumbs.tsx
'use client';

import React from 'react';
import { styles } from './Breadcrumbs.styles';
import { useTranslations } from 'next-intl';
import { usePathname } from '@/i18n/navigation';
import Link from 'next/link';

export interface BreadcrumbsProps {
  className?: string;
}

export function Breadcrumbs({
  className,
}: BreadcrumbsProps) {
  const slots = styles({});
  const t = useTranslations('breadcrumbs');
  const pathname = usePathname();

  const pathnames = pathname.split('?')[0].split('/').filter(x => x);
  
  if (pathnames.length === 0) {
    return null;
  }

  const breadcrumbs = [];
  let currentPath = '';

  breadcrumbs.push({ 
    label: t('home'), 
    href: '/' 
  });

  pathnames.forEach((path, index) => {
    currentPath += `/${path}`;
    const isLast = index === pathnames.length - 1;

    let label: string;
    
    try {
      label = t(path as any);
    } catch {
      label = path
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
    }
    
    breadcrumbs.push({
      label,
      href: isLast ? undefined : currentPath
    });
  });

  return (
    <div className={slots.base({ className })}>
      <nav className={slots.breadcrumbsWrap()}>
        <ul className={slots.breadcrumbs()}>
          {breadcrumbs.map((item, index) => (
            <li key={index} className={slots.item()}>
              {item.href ? (
                <Link href={item.href} className={slots.link()}>
                  {item.label}
                </Link>
              ) : (
                <span className={slots.text()}>
                  {item.label}
                </span>
              )}
              {index < breadcrumbs.length - 1 && (
                <span className={slots.separator()}>/</span>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}