import qs from 'qs'
import type { StrapiQueryParams, StrapiResponse } from '@/types/strapi'

// ========== 1. StrapiError (без изменений) ==========
export class StrapiError extends Error {
  constructor(message: string, public status?: number, public details?: any) {
    super(message)
    this.name = 'StrapiError'
  }
}

// ========== 2. BaseStrapiClient (без изменений) ==========
export class BaseStrapiClient {
  protected baseUrl: string;
  
  constructor() {
    this.baseUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL!
    if (!this.baseUrl) {
      throw new Error('NEXT_PUBLIC_APP_STRAPI_URL is not set')
    }
  }

  protected async request<T = any>(
    endpoint: string, 
    options: RequestInit = {},
    jwt?: string
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`

    if (process.env.NODE_ENV === 'development') {
      //console.log('🔗 BaseStrapiClient ----- ', url)
    }
  
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    }
    if (jwt) headers['Authorization'] = `Bearer ${jwt}`
  
    const config: RequestInit = {
      ...options,
      headers,
      next: options.next || { revalidate: 3600 },
    }
  
    try {
      const response = await fetch(url, config)
      const responseText = await response.text()

      if (!responseText) {
        throw new StrapiError('Empty response', response.status)
      }

      const data = JSON.parse(responseText)

      if (!response.ok) {
        throw new StrapiError(
          (data as any).error?.message || `HTTP ${response.status}`,
          response.status,
          data
        )
      }

      return data as T
    } catch (error) {
      if (error instanceof StrapiError) throw error
      throw new StrapiError('Network error', 500, error)
    }
  }
}

// ========== 3. ПУБЛИЧНЫЙ КЛИЕНТ (20 строк!) ==========
class StrapiPublic extends BaseStrapiClient {
  async get<T = any>(endpoint: string, params: StrapiQueryParams = {}) {
    const query = qs.stringify(params, { encodeValuesOnly: true })
    const url = `/api/${endpoint}${query ? `?${query}` : ''}`
    return this.request<StrapiResponse<T>>(url, { next: { revalidate: 3600 } })
  }

  async getFirst<T = any>(endpoint: string, params: StrapiQueryParams = {}) {
    const res = await this.get<T>(endpoint, params)
    //console.log('res', res)
    return res.data[0] || null
  }
}

// ========== 4. ЭКСПОРТЫ ДЛЯ ИСПОЛЬЗОВАНИЯ ==========
export const strapi = new StrapiPublic()
export const getStrapiFirst = (endpoint: string, params: any) => strapi.getFirst(endpoint, params)
export const getStrapi = (endpoint: string, params: any) => strapi.get(endpoint, params)
