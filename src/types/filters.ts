export type AttributeType = 'text' | 'number' | 'boolean' | 'select';

export type FilterType = 'range' | 'checkbox' | 'toggle';

export interface StrapiAttribute {
  id: number;
  name: string;
  slug: string;
  type: AttributeType;
  filter_type: FilterType;
  unit?: string;
}

export interface AttributeValue {
  attribute: {
    id: number;
    slug: string;
    type: AttributeType;
  };
  value_text?: string;
  value_number?: number;
  value_boolean?: boolean;
}


export interface FilterOption {
  slug: string;
  name: string;
  type: AttributeType;
  filter_type: FilterType;
  unit?: string;
  values?: string[]; 
  min?: number;
  max?: number;
}


export interface GetFiltersParams {
  categorySlug: string;
  locale?: string;
}


export interface GetFilteredProductsParams {
  categorySlug: string;
  filters?: Record<string, any>;
  page?: number;
  limit?: number;
  sort?: string;
  locale?: string;
}


// ====== Новый Фильтры ======



export interface FilterItem {
  id: number
  slug: string
  label: string
  type: 'checkbox' | 'select' | 'toggle' | 'range'
  values: FilterValue[]
  min?: number 
  max?: number
}

export interface FilterValue {
  id: number
  name: string
  slug: string
  count: number
}

export interface PriceFilterItem {
  slug: string
  label: string
  type: 'range'
  min: number
  max: number
}

