'use client';

import React, { useEffect } from 'react';

import { AttributeValueType } from '@/types/product'

import { useTranslations } from 'next-intl';

import { styles } from './Attributes.styles';


export interface AttributesProps {
  items: AttributeValueType[];
}

export function Attributes({
  items
}: AttributesProps) {
  const t = useTranslations('');
  const slots = styles();
  
  return (
    <div className={slots.base()}>
      {items.map((attribute, index) => (
        <div key={index} className={slots.item()}>
          <div className={slots.attribute()}>
            <span className={slots.attributeBack()}>
              {attribute.name}
              {attribute.unit && (
                <span className={slots.unit()}>({attribute.unit})</span>
              )}
            </span>
          </div>
          <div className={slots.value()}>
            {(() => {
              const value = attribute.value;
              const type = attribute.type;
              const unit = attribute.unit || '';

              if (value === null || value === undefined) {
                return '-';
              }

              if (type === 'boolean') {
                return value ? 'Да' : 'Нет';
              }

              if (type === 'number') {
                const numValue = Number(value);
                if (isNaN(numValue)) return '-';
                return `${numValue} ${unit}`.trim();
              }
              return String(value);
            })()}
          </div>
        </div>
      ))}
    </div>
  );
}