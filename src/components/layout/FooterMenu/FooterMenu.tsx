'use client';

import React from 'react';

import { useTranslations } from 'next-intl';

import { styles } from './FooterMenu.styles';
import Link from 'next/link';

type footerMenuItem = {
  id: number;
  key: string;
  url: string;
}

interface footerMenu {
  id: number;
  key: string;
  items: footerMenuItem[];
}

export interface FooterMenuProps {
  menu: footerMenu[];
}

export function FooterMenu({  
  menu
}: FooterMenuProps) {

  const t = useTranslations();

  const slots = styles();

  return (
    <div className={slots.base()}>
      <div className={slots.wrap()}>
        {menu.map((column) => (
          <div key={column.key}>
            <h3 className={slots.title()}>
              {t(`footerMenu.${column.key}`)}
            </h3>
            <ul className="space-y-2">
              {column.items.map((item) => (
                <li key={item.id}>
                  <Link 
                    href={item.url}
                    className={slots.link()}
                  >
                    {t(`footerMenu.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
