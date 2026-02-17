'use client';

import React from 'react';

import { ProductsSlider } from '@/components/ui/kit/ProductsSlider/ProductsSlider';

import { ProductDetailType } from '@/types/product'
 
import { styles } from './CollectionProducts.styles';


export interface CollectionProductsProps {
  products: ProductDetailType[];
  locale: string;
}

export function CollectionProducts({ products, locale }: CollectionProductsProps) {
  const slots = styles();

  return (
    <section className={slots.base()}>
      <ProductsSlider locale={locale} products={products}/>
    </section>
  );
}
