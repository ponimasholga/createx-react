import qs from 'qs';
import { StrapiUser, StrapiAuthResponse, StrapiError } from '@/types/user';
import { ProductPreview } from '@/types/product';

const STRAPI_URL = process.env.NEXT_PUBLIC_APP_STRAPI_URL || 'http://localhost:1337';

interface FavoritesResponse {
  data: ProductPreview[];
}

class StrapiService {
  private async request(endpoint: string, options: RequestInit = {}) {
    const url = `${STRAPI_URL}${endpoint}`;
    const qs = require('qs');

    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || 'Request failed');
      }

      return data;
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Unknown error occurred');
    }
  }

  async login(identifier: string, password: string): Promise<StrapiAuthResponse> {
    return this.request('/api/auth/local', {
      method: 'POST',
      body: JSON.stringify({
        identifier,
        password,
      }),
    });
  }

  async register(email: string, password: string, username: string): Promise<StrapiAuthResponse> {
    return this.request('/api/auth/local/register', {
      method: 'POST',
      body: JSON.stringify({
        username: username || email.split('@')[0],
        email,
        password,
      }),
    });
  }

  async forgotPassword(email: string) {
    return this.request('/api/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  async getMe(jwt: string) {
    return this.request('/api/users/me?populate=avatar', {
      headers: {
        'Authorization': `Bearer ${jwt}`,
      },
    });
  }
  
  async updateUserSettings(jwt: string, settings: Partial<StrapiUser>) {
    const userData = await this.getMe(jwt);
    return this.request(`/api/users/:${userData.id}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${jwt}`,
      },
      body: JSON.stringify(settings),
    });
  }

  async getCountFavorites(jwt: string | null, locale: string): Promise<number> {
    
    const query = qs.stringify(
      {
        locale,
        populate: {
          avatar: true,
          favorites: {
            populate: {
              images: true
            }
          }
        }
      },
      { encodeValuesOnly: true }
    );

    const response = await this.request(`/api/users/me?${query}`, {
      headers: { Authorization: `Bearer ${jwt}` },
    });

    return response.favorites.length;
  }


  async addToFavorites(jwt: string, productId: number): Promise<{ success: boolean }> {
    try {
      console.log('🔄 Добавление через ID пользователя...');
      
      // 1. Получаем ID пользователя (как в clearAllFavorites)
      const user = await this.request('/api/users/me', {
        headers: { Authorization: `Bearer ${jwt}` },
      });
      
      console.log('👤 ID пользователя:', user.id);
      
      // 2. Получаем текущие избранные
      const query = qs.stringify(
        {
          populate: {
            favorites: true
          }
        },
        { encodeValuesOnly: true }
      );
      
      const userWithFavorites = await this.request(`/api/users/${user.id}?${query}`, {
        headers: { Authorization: `Bearer ${jwt}` },
      });
      
      const currentFavorites = userWithFavorites.favorites || [];
      const currentFavoriteIds = currentFavorites.map((fav: any) => fav.id);
      
      // 3. Добавляем новый ID если его еще нет
      if (!currentFavoriteIds.includes(productId)) {
        currentFavoriteIds.push(productId);
      }
      
      // 4. Используем прямой endpoint с ID (как в clearAllFavorites)
      const response = await fetch(`${STRAPI_URL}/api/users/${user.id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${jwt}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          favorites: currentFavoriteIds
        }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        console.error('❌ Ошибка Strapi:', data);
        throw new Error(data.error?.message || 'Failed to update user');
      }
      
      console.log('✅ Пользователь обновлен:', data);
      return { success: true };
      
    } catch (error) {
      console.error('❌ Ошибка:', error);
      throw error;
    }
  }

  async removeFromFavorites(jwt: string, productId: number): Promise<{ success: boolean }> {
    try {
      const response = await this.request('/api/users/me', {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${jwt}`,
        },
        body: JSON.stringify({
          favorites: {
            disconnect: [productId]
          }
        }),
      });
      
      return { success: true };
    } catch (error) {
      console.error('Error removing from favorites:', error);
      throw error;
    }
  }

  async clearAllFavorites(jwt: string): Promise<{ success: boolean }> {
    try {
      console.log('🔄 Очистка через ID пользователя...');
      
      // 1. Получаем ID пользователя
      const user = await this.request('/api/users/me', {
        headers: { Authorization: `Bearer ${jwt}` },
      });
      
      console.log('👤 ID пользователя:', user.id);
      
      // 2. Используем прямой endpoint с ID
      const response = await fetch(`${STRAPI_URL}/api/users/${user.id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${jwt}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          favorites: []
        }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        console.error('❌ Ошибка Strapi:', data);
        throw new Error(data.error?.message || 'Failed to update user');
      }
      
      console.log('✅ Пользователь обновлен:', data);
      return { success: true };
      
    } catch (error) {
      console.error('❌ Ошибка:', error);
      throw error;
    }
  }

  async getFavorites(jwt: string, locale: string): Promise<ProductPreview[]> {

    console.log('locale', locale)
    
    const query = qs.stringify(
      {
        locale,
        populate: {
          favorites: {
            populate: {
              images: { fields: ['url', 'alternativeText'] },
              category: {
                fields: ['documentId', 'slug', 'title'],
              },
            },
            fields: ['documentId', 'title', 'slug', 'price', 'description']
          }
        }
      },
      { encodeValuesOnly: true }
    );

    const response = await this.request(`/api/users/me?${query}`, {
      headers: { Authorization: `Bearer ${jwt}` },
    });
    
    return response.favorites.map((item: any) => ({
      id: item.id,
      documentId: item.documentId,
      title: item.title || '',
      slug: item.slug || '',
      price: item.price || 0,
      category: {
        documentId: item.category.documentId,
        title: item.category.title,
        slug: item.category.slug
      },
      description: item.description || '',
      images: item.images?.map((img: any) => ({
        url: `${STRAPI_URL}${img.url}`
      })) || [],
    }));
  }

  async toggleFavorite(productDocumentId: string, jwt: string, locale: string): Promise<{ 
  success: boolean; 
  isFavorite: boolean;
  message?: string;
}> {
  try {
    console.log('🎯 Начинаем toggleFavorite для documentId:', productDocumentId);
    
    // 1. Получаем пользователя с избранными
    const query = qs.stringify(
      {
        locale,
        populate: {
          favorites: {
            populate: ['images']
          }
        }
      },
      { encodeValuesOnly: true }
    );

    const userResponse = await this.request(`/api/users/me?${query}`, {
      headers: { Authorization: `Bearer ${jwt}` },
    });

    console.log('👤 Пользователь:', userResponse.id);
    console.log('📋 Текущие избранные (документы):', 
      userResponse.favorites?.map((f: any) => ({ 
        id: f.id, 
        documentId: f.documentId 
      })));

    const currentFavorites = userResponse.favorites || [];
    const currentDocumentIds = currentFavorites.map((item: any) => item.documentId);

    // Проверяем, есть ли уже этот товар
    const isCurrentlyFavorite = currentDocumentIds.includes(productDocumentId);
    console.log('❓ Уже в избранном?', isCurrentlyFavorite);

    // 2. Находим продукт по documentId
    const productQuery = qs.stringify({
      filters: {
        documentId: {
          $eq: productDocumentId
        }
      },
      locale,
      populate: ['images']
    }, { encodeValuesOnly: true });

    const productResponse = await this.request(`/api/products?${productQuery}`, {
      headers: { Authorization: `Bearer ${jwt}` },
    });

    if (!productResponse.data || productResponse.data.length === 0) {
      throw new Error('Товар не найден');
    }

    const product = productResponse.data[0];
    console.log('🎯 Найден продукт:', { 
      id: product.id, 
      documentId: product.documentId,
      title: product.title 
    });

    // 3. Подготавливаем новый массив избранных
    let newFavorites: any[] = [];
    
    if (isCurrentlyFavorite) {
      // УДАЛЯЕМ: фильтруем по documentId
      newFavorites = currentFavorites.filter((item: any) => 
        item.documentId !== productDocumentId
      );
      console.log('🗑️ Удаляем товар из избранного');
    } else {
      // ДОБАВЛЯЕМ: добавляем продукт
      newFavorites = [...currentFavorites, product];
      console.log('➕ Добавляем товар в избранное');
    }

    console.log('🆕 Новые избранные:', newFavorites.map(f => f.documentId));

    // 4. Преобразуем в массив ID для Strapi
    const newFavoriteIds = newFavorites.map(item => item.id);
    console.log('🆔 ID для отправки в Strapi:', newFavoriteIds);

    // 5. Обновляем пользователя
    const updateResponse = await this.request(`/api/users/${userResponse.id}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${jwt}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        favorites: newFavoriteIds
      }),
    });

    console.log('✅ Ответ от Strapi:', updateResponse);

    // 6. Проверяем результат
    const isNowFavorite = !isCurrentlyFavorite;
    console.log('🔍 Результат: теперь в избранном?', isNowFavorite);

    return {
      success: true,
      isFavorite: isNowFavorite,
      message: isNowFavorite ? 'Добавлено в избранное' : 'Удалено из избранного'
    };

  } catch (error: any) {
    console.error('❌ Ошибка toggleFavorite:', error);
    
    return {
      success: false,
      isFavorite: false,
      message: error.message || 'Произошла ошибка'
    };
  }
}

}

export const strapiService = new StrapiService();