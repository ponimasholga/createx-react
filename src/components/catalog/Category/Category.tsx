'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { CategoryType } from '@/types/product';
import { styles } from '../Category/Category.styles';

export interface CategoryProps {
  category: CategoryType;
  locale?: string;
  basePath?: string[];
}

export function CategoryItem({
  category,
  locale = 'ru',
  basePath = [] 
}: CategoryProps) {

  const categoryPath = [...basePath, category.slug].join('/');
  const href = `/${locale}/catalog/${categoryPath}`;

  const slots = styles();

  return (
    <Link className={slots.base()} href={href}>
      {category.image && (
        <Image 
          alt={category.title}
          src={category.image.url}
          width={80}
          height={80}
          className={slots.image()}
        />
      )}
      {category.title}
    </Link>
  );
}