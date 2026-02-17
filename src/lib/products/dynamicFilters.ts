// lib/filters.ts - НОВАЯ ВЕРСИЯ
import { ProductPreview } from "@/types/product"
import { FilterItem } from "@/types/filters"

const PRIORITY_FILTERS: FilterItem[] = [
  {
    id: 2,
    slug: 'delivery',
    label: 'Доставка',
    type: 'checkbox',
    values: [
      { id: 0, slug: 'pickup', name: 'Самовывоз', count: 4872 },
      { id: 2, slug: 'cdek', name: 'СДЭК', count: 5231 }
    ]
  },
  {
    id: 3,
    slug: 'availability', 
    label: 'Наличие',
    type: 'checkbox',
    values: [
      { id: 3, slug: 'in_stock', name: 'В наличии', count: 4231 }
    ]
  }
]

export function getBrand(products: ProductPreview[]): FilterItem {
  const brandsCount = Object.values(products.reduce((acc: Record<number, { 
    id: number;
    name: string; 
    slug: string; 
    count: number 
  }>, product) => {
    const brandId = product.brand.id;
    if (!acc[brandId]) {
      acc[brandId] = {
        id: product.brand.id,
        name: product.brand.name,
        slug: product.brand.slug,
        count: 0,
      };
    }
    acc[brandId].count++;
    return acc;
  }, {}));

  return {
    id: 10101,
    slug: 'brand',
    label: 'brands',
    type: 'checkbox',
    values: brandsCount
  };
}

export function getPriceRange(products: ProductPreview[]): FilterItem {
  if (!products?.length) {
    return {
      id: 10000,
      slug: 'price',
      label: 'Цена',
      type: 'range',
      min: 0,
      max: 10000,
      values: [],
    }
  }

  const prices = products.map(p => p.price)
  const minPrice = Math.min(...prices)
  const maxPrice = Math.max(...prices)

  return {
    id: 10000,
    slug: 'price',
    label: 'Цена',
    type: 'range',
    min: minPrice,
    max: maxPrice,
    values: [],
  }
}

export function extractFiltersFromProducts(products: ProductPreview[]): FilterItem[] {
  const filters: Record<string, FilterItem> = {};

  products.forEach(product => {
    product.attributes?.forEach(attr => {
      const slug = attr.slug;
      const label = attr.label;
      
      if (!slug || !label) return;

      if (!filters[slug]) {
        filters[slug] = {
          id: attr.id || attr.attributeId,
          slug,
          label,
          type: attr.type || 'checkbox',
          values: []
        };
      }

      const filter = filters[slug];

      if (attr.values?.length) {
        attr.values.forEach((value: any) => {
          const valueSlug = value.slug || value.name.toString().toLowerCase().replace(/\s+/g, '-');
          
          const existing = filter.values.find(v => v.slug === valueSlug);
          if (existing) {
            existing.count++;
          } else {
            filter.values.push({
              id: value.id || 0,
              slug: valueSlug,
              name: value.name,
              count: 1
            });
          }
        });
      } else {
        const valueSlug = attr.value?.toString().toLowerCase().replace(/\s+/g, '-') || 'yes';
        const existing = filter.values.find(v => v.slug === valueSlug);
        
        if (existing) {
          existing.count++;
        } else {
          filter.values.push({
            id: attr.id || 0,
            slug: valueSlug,
            name: attr.value || 'Да',
            count: 1
          });
        }
      }
    });
  });

  Object.values(filters).forEach(filter => {
    filter.values.sort((a, b) => b.count - a.count);
  });

  return Object.values(filters);
}


export function getAllFilters(products?: ProductPreview[]): FilterItem[] {
  if (!products?.length) {
    return PRIORITY_FILTERS
  }
  
  const brandList = getBrand(products)
  const priceFilter = getPriceRange(products)
  const dynamicFilters = extractFiltersFromProducts(products)
  
  return [...PRIORITY_FILTERS, priceFilter, brandList, ...dynamicFilters]
}
