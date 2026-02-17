'use client';

import { NewsCategory } from '@/types/strapi';

import { useTranslations } from 'next-intl';

import { styles } from '../NewsFilter/NewsFilter.styles';

interface NewsFilterProps {
  categories: NewsCategory[];
  currentCategory: string;
  onCategoryChange: (categoryId: string) => void;
  loading?: boolean;
}

export function NewsFilter({ 
  categories, 
  currentCategory, 
  onCategoryChange,
  loading = false 
}: NewsFilterProps) {

  const t = useTranslations('common');
  const slots = styles();

  return (
    <div className={slots.base()}>
      <button
        onClick={() => onCategoryChange('all')}
        disabled={loading}
        className={slots.item({ 
          active: currentCategory === 'all',
          loading 
        })}
      >
        {t('all_news')}
      </button>
      
      {categories.map((category) => (
        <button
          key={category.documentId}
          onClick={() => onCategoryChange(category.documentId)}
          disabled={loading}
          className={slots.item({ 
            active: currentCategory === category.documentId,
            loading 
          })}
        >
          {category.title}
        </button>
      ))}
    </div>
  );
}