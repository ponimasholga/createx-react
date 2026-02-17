'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Product } from '@/components/catalog/Product/Product'
import { useFavorites } from '@/contexts/FavoritesContext'

interface UserFavoritesProps {
  user: any
  jwt: string
  locale: string
}

export default function UserFavorites({ jwt, locale }: UserFavoritesProps) {
  const { 
    favorites,
    loading 
  } = useFavorites()

  console.log('favorites', favorites)

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <span className="ml-3">Загружаем избранное...</span>
      </div>
    )
  }

  if (!favorites || favorites.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 mb-4">
          <svg className="mx-auto h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Избранное пусто</h3>
        <p className="text-gray-600 mb-6">Добавляйте товары в избранное, чтобы вернуться к ним позже</p>
        <Link 
          href="/catalog" 
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Перейти к товарам
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">
          Избранное ({favorites.length})
        </h1>
        <button
          className="text-red-600 hover:text-red-800 text-sm font-medium"
        >
          Очистить все ({favorites.length})
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {favorites.map((product: any) => (
          <Product 
            key={product.id || product.documentId} 
            product={product}
          />
        ))}
      </div>
    </div>
  )
}
