// types/strapi.ts

// Базовые примитивы Strapi
export type StrapiId = number
export type StrapiSlug = string  
export type StrapiLocale = 'ru' | 'en' | 'uk'

// Базовые типы Strapi
export interface StrapiMedia {
  id: StrapiId
  documentId?: string
  url: string
  alternativeText?: string | null
  width?: number
  height?: number
}

// Generic типы ответов Strapi
export interface StrapiResponse<T = any> {
  data: T[]
  meta: {
    pagination?: {
      page: number
      pageSize: number
      pageCount: number
      total: number
    }
  }
}

export interface StrapiEntry {
  id: StrapiId
  documentId?: string
}

// Типы связей (отношений)
export type StrapiRelation<T> = {
  data: T | null
}

export type StrapiRelationArray<T> = {
  data: T[]
}

// ========== PRODUCT API ТИПЫ ==========

// Минимальные поля для превью (списки товаров)
export const PRODUCT_PREVIEW_FIELDS = [
  'title',
  'slug', 
  'price',
  'article'
] as const

export type ProductPreviewFields = typeof PRODUCT_PREVIEW_FIELDS[number]

// Полные поля для детальной страницы
export const PRODUCT_FULL_FIELDS = [
  'title',
  'description', 
  'price',
  'slug',
  'article'
] as const

export type ProductFullFields = typeof PRODUCT_FULL_FIELDS[number]

// Populate для превью (минимальный)
export interface ProductPreviewPopulate {
  images: {
    fields: ['url', 'alternativeText']
  }
  category: {
    fields: ['slug', 'title']
  }
}

// Populate для полной страницы
export interface ProductFullPopulate {
  images: {
    fields: ['url', 'alternativeText']
  }
  category: {
    fields: ['slug', 'title']
    populate: {
      parent: {
        fields: ['title', 'slug']
      }
    }
  }
  product_group: {
    populate: {
      variants: {
        fields: ['title', 'slug', 'price', 'article']
        populate: {
          images: { fields: ['url'] }
        }
      }
    }
  }
  attributes_value: {
    populate: '*'
  }
  reviews: {
    populate: '*'
  }
  collection_product: {
    fields: ['title', 'slug']
    populate: {
      products: {
        populate: {
          images: { fields: ['url'] }
          reviews: { populate: '*' }
          category: {
            fields: ['slug', 'title']
            populate: ['parent']
          }
        }
      }
    }
  }
}

// ========== СТОRES API ТИПЫ ==========
export interface StoresPopulate {
  stocks: {
    populate: ['product', 'city']
  }
  city: {
    fields: ['name']
  }
}

// ========== ТИПЫ ПАРАМЕТРОВ ЗАПРОСОВ ==========
export interface StrapiQueryParams {
  locale?: StrapiLocale
  filters?: Record<string, any>
  fields?: string[]
  populate?: Record<string, any>
  pagination?: {
    page?: number
    pageSize?: number
  }
}


/**/


import { CategoryType } from "./product";

export interface CoreValueType {
  documentId: string;
  title: string;
  label?: string;
  description: string;
  position?: number;
  icon: ImageType;
}

export interface FactType {
  documentId: string;
  title: string;
  value: number;
  fullValue: number;
  color: string;
  symbol: string;
}

export interface BreadcrumbsAttributes {
  label: string;
  url: string
}


export interface ImageLabelType {
  id: number;
  image_url: ImageType;
  label: string
}

export interface ImageType {
  url: string;
}

export type SocialLink = {
  id: number;
  url: string;
  type: string;
  label: string;
};

export type TeamType = {
  documentId: string;
  name: string;
  post: string;
  photo: { url: string };
  social_links: SocialLink[];
};

export type FilterAttributes = {
  id: number;
  label: string;
  icon_default: ImageType;
  icon_white: ImageType;
};

export type ProjectPreviewType = {
  documentId: string;
  title: string;
  type: string;
  slug: string;
  preview_image: { url: string };
  project_type?: {
    id: number;
    label: string;
  };
};


export interface GalleryType {
  data: ImageType[];
  thumb: boolean;
}

export interface CharacteristicType {
  id: number;
  name: string;
  value: string;
  unit: React.ReactNode | null;
}


export interface NewsType {
  id: number;
  title: string;
  slug: string;
  text: string;
  publishDate: string;
  news_category: NewsCategory;
  image: ImageType | null;
}

export interface NewsCategory {
  documentId: string;
  title: string;
}

export interface NewsResponse {
  data: NewsType[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface NewsType {
  documentId: string;
  title: string;
  slug: string;
  text: string;
  publishDate: string;
  news_category: NewsCategory | null;
  image: ImageType | null;
}

export interface QuoteAttributes {
  text: React.ReactNode;
  avatar?: ImageType;
  name?: string;
  post?: string;
  signature?: ImageType;
}


export interface ServicePreviewAttributes {
  title: string;
  slug: string;
  icon: ImageType;
  icon_white: ImageType;
  poster: ImageType;
}

export interface ServiceAttributes {
  title: string;
  description: string;
  slug: string;
  poster: ImageType;
}

export interface LinkAttributes {
  label: string;
  url: string;
}

export interface PartnersAttributes {
  name: string;
  logo: ImageType;
}

export interface SliderAttributes {
  images: ImageType[];
}

export interface AdvantageType {
  documentId: string,
  title: React.ReactNode;
  description: string;
  icon: ImageType;
}

export interface ReviewAttributes {
  name: string;
  post: string;
  description: React.ReactNode;
  avatar: ImageType;
}

export interface BannerSlideAttributes {
  title: string;
  text: string;
  poster: ImageType;
}

export interface HeroBannerAttributes {
  title: string;
  description: string;
  poster: ImageType;
}

export interface HeroBannerImageType {
  title: string;
  description?: string;
  poster?: {
    id?: number;
    url?: string | null; 
  };
}

export interface VideoType {
  title?: string;
  description?: string;
  src: {
    url: string;
  }
  controls: boolean;
  autoplay: boolean;
  poster?: ImageType;
}

export interface OfficeType {
  title: string;
  address: string;
  map: string;
  phone: string;
  email: string;
  schedule: string;
}

export interface HowAttributes {
  title: string;
  description: string;
}

export interface ClientAttributes {
  logo: ImageType;
}

export interface ResultAttributes {
  label: string;
  icon: ImageType;
  number: string;
}

export interface HistoryAttributes {
  date: string;
  gallery: ImageLabelType[];
}

export interface FilterCache {
  previousFilter?: {
    key: string;
    projects: ProjectPreviewType[];
    loadedCount: number;
    totalCount: number;
  };
}

export interface FilterState {
  activeFilter: string;
  projects: ProjectPreviewType[];
  isLoading: boolean;
  hasMore: boolean;
  totalCount: number;
}

export interface SearchSuggestion {
  id: string;
  title: string;
  type: 'product' | 'category' | 'new';
  slug: string;
}

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  type: 'product' | 'category' | 'new';
  slug: string;
  image?: string;
}

export interface SearchContext {
  query: string;
  suggestions: SearchSuggestion[];
  results: SearchResult[];
  error?: string;
  selectedSuggestion: number;
}

export type SearchEvent = 
  | { type: 'INPUT_CHANGE'; value: string }
  | { type: 'SUGGESTION_SELECT'; index: number }
  | { type: 'SEARCH_SUBMIT' }
  | { type: 'SUGGESTIONS_FETCH_SUCCESS'; data: SearchSuggestion[] }
  | { type: 'SEARCH_FETCH_SUCCESS'; data: SearchResult[] }
  | { type: 'FETCH_ERROR'; error: string }
  | { type: 'CLEAR' };


// Content 

export interface ListAttributes {
  title?: string;
  items: Array<{
    id: number;
    content: string;
  }>;
}

export interface VacancyType {
  documentId: string;
  title: string;
  address: string;
  time: string;
}

export interface PickupPoint {
  documentId: string;
  title: string
  address: string
  city: string
  coordinates: {
    lat: number
    lng: number
  }
  work_hours: string
  phone?: string
  description?: string
  is_active: boolean
  createdAt: string
  updatedAt: string
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface cityType {
  documentId: string;
  name: string;
  slug: string;
  coords?: Coordinates;
  locale: string;
  isPopular: boolean;
  isActive: boolean;
}

export interface LocationResult {
  city?: cityType;
  coords?: Coordinates;
  error?: string;
  method: 'ip' | 'gps' | 'wifi' | 'unknown';
}
