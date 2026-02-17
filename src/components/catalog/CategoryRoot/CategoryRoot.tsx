'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Category } from '@/types/product';
import { styles } from '../CategoryRoot/CategoryRoot.styles';

export interface CategoryRootProps {
  locale?: string;
  categoryRoot: Category;
}

export function CategoryRoot({
  locale = 'ru',
  categoryRoot,
}: CategoryRootProps) {

  const slots = styles();

  console.log("categoryRoot", categoryRoot)

  return (
    <div className={slots.base()}>
      <div className={slots.imageLink()}>
        <Image 
          alt={categoryRoot.title}
          src={categoryRoot.image.url}
          width={80}
          height={80}
          className={slots.image()}
        />
      </div>
      <div className={slots.title()}>
        {categoryRoot.title}
      </div>
      <div className={slots.list()}>
        {categoryRoot.categories.map((category: Category, index: number) => (
          <Link 
            key={index} 
            href={category.url}
          >
            {category.title}
          </Link>
        ))}
      </div>
    </div>
  );
}