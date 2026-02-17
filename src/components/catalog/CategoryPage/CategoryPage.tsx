'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { CategoryItem } from '@/components/catalog/Category/Category';
import { Product } from '@/components/catalog/Product/Product';
import { SelectCustom } from '@/components/ui/form/SelectCustom/SelectCustom';
import { getAllFilters } from '@/lib/products/dynamicFilters';
import { Filter } from '../Filter/Filter';
import { FilterTag } from '../Filter/FilterTag/FilterTag';

import { useFilters } from '@/hooks/useFilters';

import { useTranslations } from 'next-intl';

import { Category, ProductPreview } from '@/types/product';
import { FilterItem } from '@/types/filters';

import { styles } from './CategoryPage.styles';

interface CategoryPageProps {
  locale: string;
  pathSegments: string[];
  currentCategory: Category;
  childCategories: Category[];
  products?: ProductPreview[];
  breadcrumbs: string[];
}

type SortOption = {
  value: string; 
  label: string;
};

export function CategoryPage({ 
  locale, 
  pathSegments, 
  currentCategory,
  childCategories,
  products,
}: CategoryPageProps) {
  const slots = styles();
  const t = useTranslations('catalog');

  const [filters, setFilters] = useState<FilterItem[]>([]);
  const [sortBy, setSortBy] = useState<SortOption['value']>('rating');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');


  const {
    activeFilters,
    activeFilterTags,
    filteredProducts,
    updateFilter,
    clearFilter,
    clearAllFilters,
    hasActiveFilters
  } = useFilters(products || [], filters, pathSegments.join('/'));

  useEffect(() => {
    if (products?.length) {
      setFilters(getAllFilters(products));
    }
  }, [products]);

  const sortedProducts = useMemo(() => {
    let result = [...(filteredProducts || [])];
    
    switch (sortBy) {
      case 'price_asc':
        return result.sort((a, b) => (a.price || 0) - (b.price || 0));
      case 'price_desc':
        return result.sort((a, b) => (b.price || 0) - (a.price || 0));
      case 'rating':
        return result.sort((a, b) => ((b.rating || 0) as number) - ((a.rating || 0) as number));
      case 'recommended':
        return result; // по умолчанию
      case 'discount':
        return result.sort((a, b) => ((b.discount || 0) as number) - ((a.discount || 0) as number));
      default:
        return result;
    }
  }, [filteredProducts, sortBy]);

  const SORT_OPTIONS: SortOption[] = [
    { value: 'rating', label: t('rating') || 'По рейтингу' },
    { value: 'price_asc', label: t('cheaper_first') || 'Сначала дешевые' },
    { value: 'price_desc', label: t('more_expensive_at_first') || 'Сначала дорогие' },
    { value: 'recommended', label: t('recommended') || 'Рекомендуемые' },
    { value: 'discount', label: t('by_discount_amount') || 'По скидке' }
  ];

  return (
    <div className="space-y-8">
      {/* Breadcrumbs */}
      <nav className="text-sm text-gray-500 mb-6">
        <a href={`/${locale}/catalog`} className="hover:text-black font-medium">
          Каталог
        </a>
        {pathSegments.map((segment, index) => (
          <span key={index}>
            <span className="mx-2">/</span>
            <a 
              href={`/${locale}/catalog/${pathSegments.slice(0, index + 1).join('/')}`}
              className="hover:text-black font-medium"
            >
              {segment}
            </a>
          </span>
        ))}
      </nav>
      
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        {currentCategory.title}
      </h1>
      
      {hasActiveFilters && (
        <div className={slots.tagsWrap()}>
          <div className={slots.tagsLine()}>
            {activeFilterTags.map((tag) => (
              <FilterTag 
                key={`${tag.slug}-${JSON.stringify(tag.value)}`}
                tag={tag}
                onClick={() => clearFilter(tag.slug)}
              />
            ))}
          </div>
          
          {activeFilterTags.length > 0 && (
            <button
              onClick={clearAllFilters}
              className={slots.reset()}
            >
              Сбросить все ({activeFilterTags.length})
            </button>
          )}
        </div>
      )}

      <div className={slots.main()}>
        <div className={slots.wrap()}>
          {/* 🔥 ФИЛЬТРЫ */}
          <aside className={slots.aside()}>
            {filters.length > 0 && (
              <Filter 
                filters={filters}
                products={products || []}
                basePath={pathSegments.join('/')}
                activeFilters={activeFilters}
                updateFilter={updateFilter}
              />
            )}
          </aside>

          {/* 🔥 ОСНОВНОЙ КОНТЕНТ */}
          <div className={slots.main()}>
            {/* Controls */}
            <div className={slots.top()}>
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center space-x-4">
                  <SelectCustom
                    value={sortBy}
                    onChange={(eventOrValue) => {
                      const value = typeof eventOrValue === 'string' 
                        ? eventOrValue 
                        : eventOrValue?.target?.value || 'rating';
                      setSortBy(value);
                    }}
                    options={SORT_OPTIONS}
                  />
                  
                  <div className={slots.toggle()}>
                    <button
                      className={slots.gridButton({ active: viewMode === 'grid' })}
                      onClick={() => setViewMode('grid')}
                      title="Сетка"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <rect x="3" y="3" width="7" height="7" rx="1"/>
                        <rect x="14" y="3" width="7" height="7" rx="1"/>
                        <rect x="14" y="14" width="7" height="7" rx="1"/>
                        <rect x="3" y="14" width="7" height="7" rx="1"/>
                      </svg>
                    </button>
                    <button
                      className={slots.listButton({ active: viewMode === 'list' })}
                      onClick={() => setViewMode('list')}
                      title="Список"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/>
                      </svg>
                    </button>
                  </div>
                </div>
                
                <div className={slots.count()}>
                  {sortedProducts.length} товаров
                </div>
              </div>
            </div>

            {sortedProducts.length > 0 ? (
              <div className={slots.list({ viewMode })}>
                {sortedProducts.map((product, index) => (
                  <Product 
                    key={product.documentId || index}
                    product={product}
                    viewMode={viewMode}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                <div className="text-4xl mb-4">🔍</div>
                {hasActiveFilters ? (
                  <>
                    <p className="text-lg mb-4 font-medium">Товары не найдены по текущим фильтрам</p>
                    <button 
                      onClick={clearAllFilters}
                      className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium"
                    >
                      Очистить фильтры
                    </button>
                  </>
                ) : (
                  <p className="text-lg font-medium">Товары не найдены в этой категории</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>  

      {childCategories.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-8">Подкатегории</h2>
          <div className={slots.list()}>
            {childCategories.map(child => (
              <CategoryItem 
                key={child.documentId}
                category={child}
                locale={locale}
                basePath={pathSegments}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
