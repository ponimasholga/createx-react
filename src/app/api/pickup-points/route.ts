import { NextResponse } from 'next/server'
import { PickupPoint } from '@/types/strapi'

const STRAPI_URL = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

export async function GET(request: Request) {
  try {
    const city = "Москва";
    console.log('📍 === ЗАПРОС НА ПОЛУЧЕНИЕ ПУНКТОВ САМОВЫВОЗА ===')
    console.log('Strapi URL:', STRAPI_URL)

    const params: any = {
      'filters[is_active][$eq]': true,
      'populate': '*',
      'sort': 'title:asc'
    }

    let strapiUrl = `${STRAPI_URL}/api/pickup-points?populate=*&filters[is_active][$eq]=true&sort=title:asc`

    if (city) {
      strapiUrl += `&filters[city][$contains]=${encodeURIComponent(city)}`
    }
    
    console.log('Запрос к Strapi:', strapiUrl)

    const response = await fetch(strapiUrl, {
      cache: 'no-store' // или 'force-cache' если данные редко меняются
    })

    if (!response.ok) {
      throw new Error(`Ошибка Strapi: ${response.status}`)
    }
    
    const data = await response.json()
    const points = data.data || []
    
    console.log(`✅ Получено пунктов: ${points.length}`)

    const formattedPoints: PickupPoint[] = points.map((item: PickupPoint) => {
      const coordinatesArray: [number, number] = [
        item.coordinates.lat,
        item.coordinates.lng
      ];

      return {
        documentId: item.documentId,
        title: item.title,
        address: item.address,
        city: item.city,
        coordinates: coordinatesArray,
        work_hours: item.work_hours,
        phone: item.phone,
        is_active: item.is_active,
        createdAt: item.createdAt,
        updatedAt: item.updatedAt
      };
    });

    console.log(`✅ Преобразовано пунктов: ${formattedPoints.length}`)
    console.log('Пример преобразованной точки:', formattedPoints[0])

    return NextResponse.json({
      success: true,
      message: formattedPoints.length > 0 
        ? `Найдено ${formattedPoints.length} пунктов` 
        : 'Пункты не найдены',
      data: formattedPoints,
      count: formattedPoints.length,
      city: city || null
    })
    
  } catch (error: any) {
    console.error('❌ Ошибка:', error.message)
    
    return NextResponse.json({
      success: false,
      error: 'Ошибка загрузки пунктов',
      details: error.message,
      data: [],
      count: 0
    })
  }
}