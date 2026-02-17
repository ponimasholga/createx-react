'use client';

import React from 'react';
import { styles } from './CompareFilter.styles';

interface Category {
  name: string;
  slug: string;
  count: number;
}

interface CompareFilterProps {
  categories: Category[];
  activeCategory: string;
  onCategoryChange: (categorySlug: string) => void;
}

export function CompareFilter({
  categories,
  activeCategory,
  onCategoryChange
}: CompareFilterProps) {
  const slots = styles();
  console.log('categories', categories)
  return (
    <div className={slots.base()}>
      {categories.map((category) => (
        <div 
          key={category.slug}
          className={slots.item({
            active: activeCategory === category.slug
          })}
          onClick={() => onCategoryChange(category.slug)}
        >
          {category.name}
          <span className={slots.count({
            active: activeCategory === category.slug
          })}>
            ({category.count})
          </span>
        </div>
      ))}
    </div>
  );
}