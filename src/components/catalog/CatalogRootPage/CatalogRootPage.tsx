'use client';

import React from 'react';
import { CategoryRoot } from '@/components/catalog/CategoryRoot/CategoryRoot';
import { Breadcrumbs } from '@/components/ui/kit/Breadcrumbs/Breadcrumbs';

import { Category } from '@/types/product';

import { useTranslations } from 'next-intl';

import { styles } from '../CatalogRootPage/CatalogRootPage.styles';

export interface CatalogRootPageProps {
  locale: string;
  categories: Category[];
}

export function CatalogRootPage({
  locale,
  categories
}: CatalogRootPageProps) {
  const t = useTranslations('common');
  const slots = styles();

  console.log('CatalogRootPageProps', categories)

  return (
    <main className={slots.base()}>
      <Breadcrumbs className="mb-3"/>
      <h1 className={slots.heading()}>{t('catalog')}</h1>
      <div className={slots.list()}>
        {categories.map((category) => (
          <CategoryRoot 
            key={category.documentId}
            categoryRoot={category}
          />
        ))}
      </div>
    </main>
  );
}