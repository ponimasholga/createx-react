import { BaseStrapiClient, getStrapi } from '@/lib/clients/strapi'
import { ProductMinimal, StrapiFavoritesResponse } from '@/types/favorites' 

export class FavoritesService extends BaseStrapiClient {
  async getFavorites(
    userId: number | null,
    jwt: string, 
    locale: string
  ): Promise<ProductMinimal[]> {

    if (!jwt) throw new Error('JWT required')

      console.log('userId', userId)

    const favoritesResponse = await getStrapi('favorites', {
      filters: { 
        user: { 
          id: { $eq: userId }
        } 
      },
      locale,
      populate: {
        products: {
          populate: "*"
        },
      },
      headers: { 
        Authorization: `Bearer ${jwt}` 
      },
    })

    console.log('favoritesResponse', favoritesResponse)

    return favoritesResponse || []
  }
}


export const favoritesService = new FavoritesService()