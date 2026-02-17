'use client';

import React, { useEffect, useState, useMemo } from 'react';

import { styles } from '../ComparePage/ComparePage.styles';
import { CompareFilter } from './CompareFilter/CompareFilter';
import { CompareItem } from './CompareItem/CompareItem';
import { CompareSpecsTable } from './CompareSpecsTable/CompareSpecsTable';

import { useComparisonStore } from '@/stores/comparisonStore';
import { getProductsByIds } from '@/api/catalog/getProductsByIds';

import { useTranslations } from 'next-intl';

import { CompareItemType } from '@/types/product';


interface ComparePageProps {
  locale: string;
}

export function ComparePage({ locale }: ComparePageProps) {
  const t = useTranslations('compare');
  const slots = styles();

  const { documentIds, clearComparison } = useComparisonStore();
  const [products, setProducts] = useState<CompareItemType[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('');

  useEffect(() => {
    const loadMore = async () => {
      const productsData = await getProductsByIds(locale, documentIds);
      setProducts(productsData);
    };
    
    loadMore();
  }, []);

  const categories = useMemo(() => {
    const categoryMap = new Map<string, { name: string; slug: string; count: number }>();

    products.forEach(product => {
      if (product.category && product.category.slug) {
        const existing = categoryMap.get(product.category.slug);
        
        if (existing) {
          existing.count += 1;
        } else {
          categoryMap.set(product.category.slug, {
            name: product.category.title,
            slug: product.category.slug,
            count: 1
          });
        }
      }
    });

    return Array.from(categoryMap.values());
  }, [products]);

  useEffect(() => {
    if (categories.length > 0 && !activeCategory) {
      const firstCategory = categories[0];
      setActiveCategory(firstCategory.slug);
    }
  }, [categories, activeCategory]);

  const filteredProducts = useMemo(() => {
    if (!activeCategory || activeCategory === '' || categories.length === 0) {
      return products;
    }

    return products.filter(product => 
      product.category?.slug === activeCategory
    );
  }, [products, activeCategory, categories]);

  console.log('productsCompare', products, filteredProducts)

  return (
    <main className={slots.base()}> 
      <h1 className={slots.heading()}>{t('title')}</h1>

      {categories.length > 0 && (
        <CompareFilter 
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      )}

      {filteredProducts.length > 0 && (
        <div className={slots.top()}>
          <button className={slots.deleteAll()} onClick={clearComparison}>
            {t('delete_all')}
          </button>
        </div>
      )}

      <div className={slots.list()}>
        {filteredProducts.length === 0 ? (
          <div className="text-center py-8">
            {products.length > 0 
              ? "Нет товаров в выбранной категории"
              : t('emptyTitle')
            }
          </div>
        ) : (
          filteredProducts.map(product => (
            <CompareItem 
              key={product.documentId} 
              locale={locale} 
              item={product}
            />
          ))
        )}
      </div>

      {filteredProducts.length > 0 && (
        <CompareSpecsTable 
          products={filteredProducts}
        />
      )}
      
    </main>
  );
}