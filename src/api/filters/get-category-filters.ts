'use server';

import qs from 'qs';
import { getCategoryBySlug } from '@/api/category/getCategoryBySlug';

const STRAPI_URL = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

export async function getCategoryFilters(categorySlug: string, locale: string = 'ru') {
  const category = await getCategoryBySlug(categorySlug, locale);
  
  if (!category?.attributes?.length) {
    console.log('❌ Нет атрибутов в категории:', categorySlug);
    return [];
  }

  console.log('📋 Атрибуты категории:', category.attributes.map(a => a.name));
  
  // ✅ Создаем карту slug → атрибут
  const categoryAttrMap: Record<string, any> = {};
  category.attributes.forEach(attr => {
    categoryAttrMap[attr.slug || attr.name.toLowerCase().replace(/\s+/g, '-')] = attr;
  });
  
  console.log('🗺️ categoryAttrMap:', Object.keys(categoryAttrMap));

  const productsQuery = qs.stringify({
    filters: {
      category: { slug: { $eq: categorySlug } },
    },
    populate: {
      attributes_value: {
        on: { 
          'special.product-attribute-value': {
            populate: {
              attribute: {
                fields: ['name', 'slug', 'type', 'unit']
              }
            }
          }
        }
      },
      reviews: {
        populate: '*'
      }
    },
    locale: 'ru',
    pagination: { page: 1, pageSize: 100 },
  }, { encodeValuesOnly: true });

  const response = await fetch(`${STRAPI_URL}/api/products?${productsQuery}`);
  const resJson = await response.json();

  console.log(`📦 Товаров найдено: ${resJson.data?.length || 0}` , resJson.data);

  const attrValues: Record<string, Set<string>> = {};
  
  resJson.data?.forEach((product: any) => {
    (product.attributes_value || []).forEach((attrVal: any) => {
      const attrSlug = attrVal.attribute?.slug;  // "color", "width", "drawing"
      
      console.log(`🔍 attrSlug="${attrSlug}", value="${attrVal.value_text || attrVal.value_boolean}"`);
      
      if (attrSlug && categoryAttrMap[attrSlug]) {
        let value = attrVal.value_text;
        if (!value && attrVal.value_number !== null && attrVal.value_number !== undefined) {
          value = attrVal.value_number.toString();
        }
        if (!value && attrVal.value_boolean !== null && attrVal.value_boolean !== undefined) {
          value = attrVal.value_boolean ? 'Да' : 'Нет';
        }
        
        if (value) {
          attrValues[attrSlug] = attrValues[attrSlug] || new Set();
          attrValues[attrSlug].add(value);
        }
      }
    });
  });

  console.log('🔢 Найденные значения по slug:', attrValues);

  return category.attributes
    .map(attr => {
      const attrSlug = attr.slug || attr.name.toLowerCase().replace(/\s+/g, '-');
      return {
        slug: attrSlug,
        name: attr.name,
        filter_type: attr.filter_type,
        type: attr.type || 'text',
        values: Array.from(attrValues[attrSlug] || [])
      };
    })
    .filter(f => f.values.length > 0);
}
