import { CatalogRootPage } from '@/components/catalog/CatalogRootPage/CatalogRootPage';
import { CategoryPage } from '@/components/catalog/CategoryPage/CategoryPage';
import { ProductDetail } from '@/components/catalog/ProductDetail/ProductDetail';
import { getCategories } from '@/lib/products/getCategories'; 
import { getProductPreviews } from '@/lib/products/getProductsPreview';
import { getProductBySlug } from '@/lib/products/getProductBySlug';
import { getCategoryBySlug } from '@/lib/products/getCategoryBySlug';
import { getCurrentUser } from '@/lib/session';

import { ProductPreview } from '@/types/product';

export default async function CatalogDynamicPage({
  params,
}: {
  params: Promise<{ 
    locale: string;
    slug?: string[];
  }>;
}) {
  const { locale, slug } = await params;
  const pathSegments = slug || [];

  if (pathSegments.length === 0) {
  const rootCategories = await getCategories(locale);

  console.log("rootCategories", rootCategories)
  
  /* СТРАНИЦА С КАТЕГОРИЯМИ (Каталог)*/
    return (
        <CatalogRootPage 
          locale={locale} 
          categories={rootCategories}
        />
    );
  }

   /* СТРАНИЦА С КАТЕГОРИЯМИ  и товарами*/
  const currentSlug = pathSegments[pathSegments.length - 1];

  const categoryResult = await getCategoryBySlug(currentSlug, locale);
  
  if (categoryResult.category) {
    const { products } = await getProductPreviews({ 
      categorySlug: currentSlug, 
      locale 
    });

    return (
      <main className='container pt-40 pb-40'>
        <CategoryPage 
          locale={locale}
          pathSegments={pathSegments}
          currentCategory={categoryResult.category} 
          breadcrumbs={categoryResult.breadcrumbs}
          childCategories={categoryResult.childCategories}
          products={products}
        />
      </main>
    );
  }

    const productData = await getProductBySlug({ 
    slug: currentSlug, 
    locale 
  });
  if (productData?.stores) {
    console.log('productData.stores', productData.stores)
  }

  if (productData?.product) {
    const user = await getCurrentUser();
    const categoryPath = pathSegments.slice(0, -1);
    
    return (
      <main>
        <ProductDetail
          product={productData.product}
          stores={productData.stores}
          locale={locale}
          categoryPath={categoryPath}
          isAuth={!!user}
        />
      </main>
    );
  }

  // ✅ Ничего не найдено
  return (
    <div className="container pt-40 text-center py-20">
      <h1 className="text-2xl font-bold mb-4">Страница не найдена</h1>
      <p className="text-gray-600 mb-6">
        Запрошенная страница "{currentSlug}" не существует
      </p>
      <a 
        href={`/${locale}/catalog`}
        className="text-blue-600 hover:text-blue-800 underline"
      >
        ← Вернуться в каталог
      </a>
    </div>
  );
}