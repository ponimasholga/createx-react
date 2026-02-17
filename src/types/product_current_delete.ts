// types/product.ts
import type {
  StrapiId,
  StrapiSlug,
  StrapiLocale,
  StrapiMedia,
  StrapiRelation,
  StrapiRelationArray
} from './strapi'

export interface ProductPreview {
  id: StrapiId
  documentId?: string
  title: string
  slug: StrapiSlug
  price: number | null
  article?: string
  firstImage?: string | null
  category?: {
    title: string
    slug: StrapiSlug
  }
}









/**/

import { AuthUser } from '@/types/user'

export interface ProductPreviewType {
  documentId: string;
  id: string;

}

/*  Старый вариант */




export interface AttributeValueType {
  id: number;
  documentId: string;
  slug: string;
  name: string;
  unit: string;
  type: 'text' | 'number' | 'boolean' | 'select';
  attribute: {
    documentId: string;
    name: string;
    
    
    unit?: string;
  };
  value_text?: string;
  value_number?: number;
  value_boolean?: boolean;
}

export interface ReviewProductDetailType {
  id: string;
  message: string;
  rating: number,
  advantages:  string;
  flaws:  string;
  answer: string;
  date: string;
  user: AuthUser
}

export interface ProductDetailType {
  documentId: string;
  title: string;
  description: string;
  price: number;
  slug: string;
  article: string;
  images: ProductImageType[];
  category: CategoryType;
  product_group: any;
  attributes: AttributeValueType[];
  reviews: ReviewProductDetailType[];
}

export interface ProductType {
  documentId: string;
  title: string;
  description: string;
  article: string;
  price: number;
  slug: string;
  images: ProductImageType[];
  category: CategoryType;
  product_group: any;
  reviews: ReviewProductDetailType[];
}

export type ProductImageType = {
  url: string;
}

export interface CategoryType {
  id: string;
  documentId: string; 
  title: string;
  slug: string;
  url: string; 
  image?: { url: string } | null;
  parentId: string;
  categories: CategoryType[]
  level: number;
  products: ProductType[];
  attributes: AttributeValueType[]
}

export interface CategoryChildrenType {
  documentId: string; 
  title: string;
  slug: string;
}

export interface CategoryRootType {
  documentId: string;
  title: string;
  url: string;
  slug: string;
  image: {
    url: string;
  },
  categories: CategoryType[]
}




/* Типы для страницы сравнения */

export interface CompareCategoryType {
  title: string;
  slug: string;
}

export interface CompareItemType {
  documentId: string;
  title: string;
  article: string;
  price: number;
  slug: string;
  category: CompareCategoryType;
  image: ProductImageType[];
}

export interface CompareItemResponseType {
  documentId: string;
  title: string;
  article: string;
  price: number;
  slug: string;
  category: CategoryType;
  images: ProductImageType[];
}

