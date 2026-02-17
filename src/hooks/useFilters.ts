'use client';
import { useState, useCallback, useEffect, useMemo } from 'react';
import { FilterItem } from '@/types/filters';
import { ProductPreview } from '@/types/product';

export type CheckboxValue = string[];
export type RangeValue = { min: number; max: number };
export type ToggleValue = boolean;
export type ActiveFilterValue = CheckboxValue | RangeValue | ToggleValue;
export type ActiveFilters = Record<string, ActiveFilterValue>;

export interface ActiveFilterTag {
  slug: string;
  name: string;
  value: ActiveFilterValue;
}

interface TypedFilterItem extends FilterItem {
  min?: number;
  max?: number;
}


export function filterProducts(
  products: ProductPreview[], 
  activeFilters: ActiveFilters
): ProductPreview[] {
  if (!products.length) return [];
  
  return products.filter(product => {
    const priceFilter = activeFilters.price as RangeValue | undefined;
    if (priceFilter) {
      const inPriceRange = product.price >= priceFilter.min && product.price <= priceFilter.max;
      if (!inPriceRange) return false;
    }

    const brandFilter = activeFilters.brand;
    if (Array.isArray(brandFilter) && brandFilter.length > 0) {
      const productBrandSlug = product.brand?.slug;
      console.log(productBrandSlug)
      
      // ✅ brandFilter - это уже массив slugs
      const brandMatch = brandFilter.includes(productBrandSlug || '');
      console.log(`🏷️ BRAND MATCH: ${productBrandSlug} →`, brandMatch);
      
      if (!brandMatch) return false;
    }

    // 📊 CHECKBOX (атрибуты, исключая бренды)
    for (const [slug, values] of Object.entries(activeFilters)) {
      // Пропускаем бренды - они уже обработаны
      if (slug === 'brand') continue;
      
      if (Array.isArray(values) && values.length > 0) {
        let hasMatch = false;
        const attr = product.attributes?.find(a => a.slug === slug);
        
        if (attr?.values) {
          hasMatch = attr.values.some((v: any) => {
            const vSlug = String(v.slug);
            return values.includes(vSlug) || 
                   typeof vSlug === 'string' && values.includes(vSlug.toLowerCase());
          });
        }
        
        if (!hasMatch && attr?.value !== undefined) {
          const attrValue = String(attr.value);
          hasMatch = values.includes(attrValue) || 
                    (typeof attr.value === 'string' 
                      ? values.includes(attrValue.toLowerCase())
                      : false) ||
                    values.some(val => {
                      const valStr = String(val);
                      return typeof attr.value === 'string' 
                        ? attrValue.toLowerCase().includes(valStr.toLowerCase())
                        : attrValue.includes(valStr);
                    });
        }
        
        console.log(`✅ ${slug} MATCH:`, hasMatch);
        if (!hasMatch) return false;
      }
    }
    
    return true;
  });
}

export function useFilters(
  products: ProductPreview[], 
  filters: TypedFilterItem[],
  basePath: string
) {
  
  const [activeFilters, setActiveFilters] = useState<ActiveFilters>({});


  const filteredProducts = useMemo(() => {
    const result = filterProducts(products, activeFilters);
    return result;
  }, [products, activeFilters]);

  const activeFilterTags = useMemo(() => {
    const tags: ActiveFilterTag[] = [];
    
    Object.entries(activeFilters).forEach(([slug, value]) => {
      const filter = filters.find(f => f.slug === slug);
      if (!filter) {
        console.warn(`❌ Filter not found: ${slug}`);
        return;
      }

      if (Array.isArray(value)) {
        if (value.length > 0) {
          const filterValue = filter.values?.find(v => v.slug === value[0]);
          tags.push({ 
            slug, 
            name: `${filter.label}: ${value.join(', ')}`, 
            value 
          });
        }
      } else if (isRangeValue(value)) {
        tags.push({
          slug,
          name: `${filter.label}: ${value.min.toLocaleString()}-${value.max.toLocaleString()}₽`,
          value
        });
      } else if (filter) {
        tags.push({ 
          slug, 
          name: filter.label, 
          value 
        });
      }
    });
    return tags;
  }, [activeFilters, filters]);

  function isRangeValue(value: ActiveFilterValue): value is RangeValue {
    return typeof value === 'object' && value !== null && 'min' in value && 'max' in value;
  }

  useEffect(() => {
    if (!filters.length) return;
    
    const params = new URLSearchParams(window.location.search);
    const urlFilters: ActiveFilters = {};
    
    filters.forEach(filter => {
      if (params.has(filter.slug)) {
        const value = params.get(filter.slug);
        if (filter.type === 'range' && value?.includes('-')) {
          const [min, max] = value.split('-').map(Number);
          urlFilters[filter.slug] = { min, max };
        } else if (filter.type === 'checkbox') {
          urlFilters[filter.slug] = value?.split(',') || [];
        } else {
          urlFilters[filter.slug] = value === 'true';
        }
      }
    });
    
    if (Object.keys(urlFilters).length > 0) {
      setActiveFilters(urlFilters);
    }
  }, [filters]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const params = new URLSearchParams();
      Object.entries(activeFilters).forEach(([slug, value]) => {
        if (Array.isArray(value) && value.length > 0) {
          params.set(slug, (value as string[]).join(','));
        } else if (isRangeValue(value)) {
          params.set(slug, `${value.min}-${value.max}`);
        } else if (value) {
          params.set(slug, String(value));
        }
      });
      
      const newUrl = `${window.location.pathname}?${params.toString()}`;
      if (newUrl !== window.location.href) {
        window.history.replaceState({}, '', newUrl);
      }
    }, 300);
    
    return () => clearTimeout(timeout);
  }, [activeFilters]);

  const updateFilter = useCallback((slug: string, value: ActiveFilterValue) => {
    setActiveFilters(prev => {
      const newFilters = { ...prev };
      if (!value || (Array.isArray(value) && !value.length)) {
        delete newFilters[slug];
      } else {
        newFilters[slug] = value;
      }
      return newFilters;
    });
  }, []);

  const clearFilter = useCallback((slug: string) => {
    setActiveFilters(prev => {
      const newFilters = { ...prev };
      delete newFilters[slug];
      return newFilters;
    });
  }, []);

  const clearAllFilters = useCallback(() => {
    setActiveFilters({});
  }, []);

  return {
    activeFilters,
    activeFilterTags,
    filteredProducts,
    updateFilter,
    clearFilter,
    clearAllFilters,
    hasActiveFilters: Object.keys(activeFilters).length > 0
  };
}
