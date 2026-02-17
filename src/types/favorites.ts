export interface StrapiProductRaw {
  id: number
  documentId: string
  title: string
  slug: string
  price: number
  images: StrapiImageRaw[]
  category?: {
    id: number
    documentId: string
    title: string
    slug: string
  }
}

export interface StrapiImageRaw {
  id: number
  documentId: string
  name: string
  url: string
  formats?: {
    thumbnail?: StrapiImageFormat
    small?: StrapiImageFormat
    medium?: StrapiImageFormat
  }
}

export interface StrapiImageFormat {
  name: string
  url: string
  width: number
  height: number
  size: number
}

export interface StrapiFavoriteRaw {
  data: {
    id: number
      products: {
        data: StrapiProductRaw[]
      }
  } | null
}

export interface ProductMinimal {
  id: number
  documentId: string
  title: string
  slug: string
  price: number
  images: Array<{
    id: number
    url: string
    formats?: {
      thumbnail?: { url: string }
      small?: { url: string }
    }
  }>
}


export interface FavoriteItem {
  id: number
  documentId: string
  products: ProductMinimal[]
}

export interface StrapiFavoritesResponse {
  data: {
    id: number
    attributes: {
      products: {
        data: ProductMinimal[]
      }
    }
  } | null
}


export interface StrapiFavoritesResponse {
  data: {
    id: number
    attributes: {
      products: {
        data: ProductMinimal[]
      }
    }
  } | null
}

export interface FavoritesContextType {
  favorites: ProductMinimal[];
  favoritesCount: number;
  isLoading: boolean;
  error: string | null;
  
  addFavorite: (documentId: string) => Promise<void>;
  removeFavorite: (documentId: string) => Promise<void>;
  toggleFavorite: (documentId: string) => Promise<void>;
  clearFavorites: () => Promise<void>;
  refreshFavorites: () => Promise<void>;

  isFavorite: (documentId: string) => boolean;
}

export interface FavoritesProviderProps {
  children: React.ReactNode;
  jwt: string | null;
  locale: string;
  userId?: number | null;
}


