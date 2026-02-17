'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { styles } from './ProjectCategory.styles';

import { ProjectType } from '@/types/projects';


import { useTranslations } from 'next-intl';

export interface ProjectCategoryProps {
  items: ProjectType[];
  locale: string;
}

export function ProjectCategory({ items, locale }: ProjectCategoryProps) {
  const slots = styles();
  const t = useTranslations('common');

  return (
    <section className={slots.base()}>
      <div className={slots.list()}>
        {items.map((item, index) => (
          <Link href={`/projects/${item.slug}`} className={slots.item()} key={index}>
            <div className={slots.logoWrap()}>
              {item.poster?.url && (
                <Image
                  src={item.poster.url}
                  width={575}
                  height={420}
                  alt={item.title}
                  className={slots.logo()}
                />
              )}
            </div>
            <div className={slots.body()}>
              <div className={slots.title()}>{item.title}</div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
