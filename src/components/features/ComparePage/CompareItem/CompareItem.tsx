'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

import { Trash } from 'lucide-react';

import { AddToCartButton } from '@/components/ui/kit/AddToCartButton/AddToCartButton';

import { useComparisonStore } from '@/stores/comparisonStore';

import { CompareItemType } from '@/types/product';

import { useTranslations } from 'next-intl';

import { styles } from './CompareItem.styles';

export interface CompareItemProps {
  item: CompareItemType;
  locale: string;
}

export function CompareItem({ item }: CompareItemProps) {
  const slots = styles();
  const t = useTranslations('common');
  
  const { removeFromComparison } = useComparisonStore();

  const handleToggle = (productDocumentId: string) => {
    removeFromComparison(productDocumentId);
  };

  console.log('items', item)
  
  return (
    <div className={slots.base()}>
      <Trash 
        size={18}
        onClick={() => handleToggle(item.documentId)}
        className={slots.trash()}
      />
      <Link href="/" className={slots.gallery()}>
        <Image
          width={320}
          height={320}
          alt={item.title}
          src={item.image}
        />
      </Link>
      <div className={slots.body()}>
        <div className={slots.attr()}>
          Арт. {item.article}
        </div>
        <Link href={`/catalog/${item.slug || item.documentId}`} className={slots.title()}>
          {item.title}
        </Link>
        <div className={slots.priceWrap()}>
          <span className={slots.price()}>{item.price}</span> ₽/шт.
        </div>
        <div className={slots.action()}>
          <AddToCartButton
            productId={item.documentId}
            productName={item.title}
            price={item.price}
            className="mt-4 w-full"
          />
        </div>
      </div>
    </div>
  );
}