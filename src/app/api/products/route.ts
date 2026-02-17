import { NextRequest, NextResponse } from 'next/server';
import { CompareItemResponseType, ProductImageType } from '@/types/product';
const STRAPI_URL = process.env.NEXT_PUBLIC_APP_STRAPI_URL;
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;

export async function GET(request: NextRequest) {
  try {
    const documentIds = request.nextUrl.searchParams.get('documentIds');
    if (!documentIds) {
      return NextResponse.json({ success: false, data: [], error: 'No documentIds provided' });
    }

    const ids = documentIds.split(',').filter(id => id.trim());
    if (ids.length === 0) {
      return NextResponse.json({ success: false, data: [], error: 'Invalid documentIds' });
    }

    const filters = ids.map(id => `filters[documentId][$eq]=${encodeURIComponent(id)}`).join('&');
    const url = `${STRAPI_URL}/api/products?${filters}&populate=*`;
    
    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${STRAPI_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      console.error('Strapi error:', response.status, await response.text());
      return NextResponse.json({ 
        success: false, 
        data: [], 
        error: `Strapi error: ${response.status}` 
      });
    }

    const strapiResponse = await response.json();

    console.log('strapiResponse', strapiResponse)
    
    const formattedData = strapiResponse.data.map((item: CompareItemResponseType) => {
      const firstImage =
        item.images && item.images.length > 0
          ? `${STRAPI_URL}${item.images[0].url}`
          : null;
      
      return {
        documentId: item.documentId,
        title: item.title,
        price: item.price || 0,
        category: item.category,
        article: item.article,
        slug: item.slug,
        image: firstImage,
        specifications: item.specifications || {},
      };
    });

    return NextResponse.json({ 
      success: true, 
      data: formattedData,
      count: formattedData.length 
    });

  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json({ 
      success: false, 
      data: [], 
      error: error instanceof Error ? error.message : 'Unknown error' 
    });
  }
}