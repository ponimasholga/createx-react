import type {
  StrapiId,
  StrapiSlug, 
  cityType
} from './strapi'
import { SafeUser } from '@/lib/session';

// ========== ОБЩИЙ тип категории ==========
export interface Category {
  id: StrapiId
  documentId: string
  title: string
  image: {
    url: string
  }
  url: string
  slug: StrapiSlug
  parent?: Category | null
  categories: Category[]
}

export interface CategoryChildren{
  id: StrapiId
  documentId: string
  title: string
  url: string
  slug: StrapiSlug
  parent?: Category | null
  categories: Category | null
}

// ========== ПРОСТАЯ категория для превью ==========
export interface CategoryPreview {
  documentId: string
  title: string
  slug: StrapiSlug
}

// ========== ОСНОВНЫЕ ТИПЫ ПРОДУКТА ==========

export interface ProductReview {
  id: StrapiId
  documentId: string
  user: SafeUser
  message: string
  rating: number
  advantages: string
  flaws: string
  answer: string
  date: string
}

export interface ProductPreview {
  id: number
  documentId: string
  title: string
  brand: {
    id: number
    slug: string
    name: string
  }
  slug: StrapiSlug
  description: string
  images: ProcessedImage[]
  url: string
  price: number
  old_price: number
  discount: number
  article?: string
  attributes: any[] | []
  firstImage?: string | null
  category?: CategoryPreview | null
  reviews_count: number;
  rating: number;
}


export interface StrapiProductPreview {
  id: StrapiId
  documentId?: string
  title: string
  brand: string;
  slug: StrapiSlug
  description: string
  images: ProcessedImage[]
  url: string
  price: number
  old_price: number
  firstImage?: string | null
  attributes_value: any[] | []
  category?: CategoryPreview | null
  reviews: ProductReview[];
}

// ========== Полный продукт ==========
export interface ProductFull {
  documentId: string
  title: string
  slug: StrapiSlug
  description: string
  article: string
  price: number
  only_online: Boolean
  old_price: number
  discount: number
  images: ProcessedImage[]
  attributes: ProductAttribute[]
  reviews?: ProductReview[];
  category: Category | null
  productGroup?: ProductGroup | null
  rating: number;
  collectionProducts?: ProductPreview[]
}

// ========== ИЗОБРАЖЕНИЯ ==========
export interface ProcessedImage {
  id: StrapiId
  documentId?: string
  url: string
  alt: string
}

// ========== АТРИБУТЫ ==========
export interface ProductAttribute {
  id: StrapiId
  attributeId: StrapiId
  name: string
  slug: StrapiSlug
  type: 'text' | 'number' | 'boolean'
  unit?: string
  value: string | number | boolean
  valueText?: string | null
  valueNumber?: number | null
  valueBoolean?: boolean | null
}

// ========== ГРУППЫ ПРОДУКТОВ ==========
export interface ProductGroup {
  id: StrapiId
  documentId?: string
  name: string
  slug: StrapiSlug
  variants: ProductVariant[]
  allVariants: ProductVariant[]
}

export interface ProductVariant {
  id: StrapiId
  documentId?: string
  title: string
  slug: StrapiSlug
  price: number
  article: string
  firstImage: string | null
  images: ProcessedImage[]
}

// ========== МАГАЗИНЫ ==========
export interface Store {
  id: StrapiId
  documentId?: string
  name: string
  schedule: string
  address: string
  coordinates: {
    lat: number
    lng: number
  }
  city?: {
    name: string
  } | null
  stocks: any[]
}

// ========== API ТИПЫ ==========
export interface GetProductResult {
  product: ProductFull | null
  stores: Store[]
}

export interface GetProductParams {
  slug: StrapiSlug
  locale: string;
}

// ===== ФИЛЬТРЫ =====

export interface DynamicFilter {
  id: string
  slug: string
  name: string
  type: 'checkbox' | 'radio' | 'range' | 'select'
  values: FilterValue[]
  activeValues: string[]
}

export interface FilterValue {
  id: string
  value: string
  slug: string
  count: number
}

export interface FilterState {
  [filterSlug: string]: string[] | { min: number; max: number }
  sort: SortType
  page: number
}

export interface StockType {
  product: ProductFull,
  quantity: number;
}


export interface StoreType {
  documentId: string;
  name: string;
  address: string;
  distance?: string;
  city: cityType;
  quantity: number;
  isOpen: boolean;
  openingHours?: string;
  phone?: string;
  stocks: StockType[]
}