'use client';

import React from 'react';
import { styles } from '../NewsList/NewsList.styles';
import { NewsCard } from '@/components/ui/kit/NewsCard/NewsCard';
import { NewsType } from '@/types/strapi';

export interface NewsListProps {
  items: NewsType[];
  loading?: boolean;
  locale: string;
}

export function NewsList({
  items,
  loading = false,
  locale
}: NewsListProps) {
  const slots = styles();

  if (loading && items.length === 0) {
    return (
      <section className={slots.base()}>
        <div className={slots.wrap()}>
          <div className={slots.list()}>
            {[...Array(6)].map((_, index) => (
              <div key={index} className={slots.item()}>
                <div className="animate-pulse bg-gray-200 h-64 rounded-lg"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={slots.base()}>
      <div className={slots.wrap()}>
        <div className={slots.list()}>
          {items.map((item, index) => (
            <NewsCard
              locale={locale}
              className={slots.item()}
              key={index}
              item={item}
            />
          ))}
        </div>
      </div>
    </section>
  );
}