'use client';

import React, { useMemo } from 'react';
import { styles } from './CompareSpecsTable.styles';

interface Product {
  documentId: string;
  title: string;
  attributes?: any[]; // массив объектов атрибутов
}

interface CompareSpecsTableProps {
  products: Product[];
  showOnlyDifferences?: boolean;
}

interface Specification {
  name: string;
  values: (string | number | boolean | null)[];
  isDifferent: boolean;
  category: string;
}

export function CompareSpecsTable({ products, showOnlyDifferences }: CompareSpecsTableProps) {
  const slots = styles();

  console.log('products CompareSpecsTable', products);

  const allAttributes = useMemo(() => {
    if (products.length === 0) return [];

    const specsMap = new Map<string, Specification>();
    
    products.forEach((product, productIndex) => {
      if (!product.attributes || !Array.isArray(product.attributes)) return;

      // Проходим по массиву атрибутов
      product.attributes.forEach((attrValue: any, attrIndex: number) => {
        if (!attrValue) return;

        // Берем название атрибута из объекта
        const attrName = attrValue.name || `Атрибут ${attrIndex}`;
        const attrUnit = attrValue.unit || '';
        const displayName = attrUnit ? `${attrName} (${attrUnit})` : attrName;
        
        // Значение атрибута
        const value = attrValue.value ?? attrValue.valueText ?? attrValue.value_text ?? 
                     attrValue.valueNumber ?? attrValue.value_number ?? 
                     attrValue.valueBoolean ?? attrValue.value_boolean ?? null;

        // Уникальный ключ по ID атрибута или имени
        const specKey = attrValue.attributeId || attrValue.id || attrValue.attribute?.id || attrName;

        if (!specsMap.has(specKey)) {
          specsMap.set(specKey, {
            name: displayName,
            category: attrName, // название атрибута как категория
            values: new Array(products.length).fill(null),
            isDifferent: false
          });
        }
        
        const spec = specsMap.get(specKey)!;
        spec.values[productIndex] = value;
      });
    });

    // Вычисляем различия
    specsMap.forEach(spec => {
      const nonNullValues = spec.values.filter(v => v !== null && v !== undefined);
      if (nonNullValues.length === 0) {
        spec.isDifferent = false;
        return;
      }
      
      const firstNonNullValue = nonNullValues[0];
      spec.isDifferent = spec.values.some((value) => {
        if (value === null || value === undefined || firstNonNullValue === null) return false;
        return JSON.stringify(value) !== JSON.stringify(firstNonNullValue);
      });
    });

    return Array.from(specsMap.values());
  }, [products]);

  const groupedSpecs = useMemo(() => {
    const groups: Record<string, Specification[]> = {};
    
    allAttributes.forEach(spec => {
      if (!groups[spec.category]) {
        groups[spec.category] = [];
      }
      groups[spec.category].push(spec);
    });

    return groups;
  }, [allAttributes]);

  const filteredGroups = useMemo(() => {
    if (!showOnlyDifferences) return groupedSpecs;

    const filtered: Record<string, Specification[]> = {};
    
    Object.entries(groupedSpecs).forEach(([category, specs]) => {
      const filteredSpecs = specs.filter(spec => spec.isDifferent);
      if (filteredSpecs.length > 0) {
        filtered[category] = filteredSpecs;
      }
    });

    return filtered;
  }, [groupedSpecs, showOnlyDifferences]);

  if (products.length === 0) return null;

  const formatValue = (value: any): string => {
    if (value === null || value === undefined) return '—';
    if (typeof value === 'boolean') return value ? 'Да' : 'Нет';
    return String(value);
  };

  console.log('allAttributes', allAttributes);
  console.log('filteredGroups', filteredGroups);

  return (
    <div className={slots.base()}>
      {Object.entries(filteredGroups).map(([category, specs]) => (
        <div key={category} className={slots.category()}>
          <div className="space-y-3 mt-4">
            {specs.map((spec, idx) => (
              <div 
                key={`${category}-${spec.name}-${idx}`}
                className={slots.item()}
              >
                {/* Название характеристики { isDifferent: spec.isDifferent }*/}
                <div className={slots.specNameBlock()}>
                  <span className={slots.specName()}>{spec.name}</span>
                  {spec.isDifferent && (
                    <span className={slots.differenceBadge()}>Отличается</span>
                  )}
                </div>

                <div className={slots.row()}>
                  {/* Значения товаров */}
                    {spec.values.map((value, productIdx) => (
                      <div 
                        key={`${products[productIdx]?.documentId}-${spec.name}`}
                        className={slots.specValue()}
                      >
                        <span className={value === null || value === undefined ? 'text-gray-400' : ''}>
                          {formatValue(value)}
                        </span>
                      </div>
                    ))}
                </div>
                
                
              </div>
            ))}
          </div>
        </div>
      ))}
      
      {Object.keys(filteredGroups).length === 0 && showOnlyDifferences && (
        <div className="text-center py-8 text-gray-500">
          Все характеристики одинаковые
        </div>
      )}
    </div>
  );
}
