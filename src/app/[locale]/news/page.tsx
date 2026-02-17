import { HeroBannerImage } from '@/components/ui/kit/banner/HeroBannerImage/HeroBannerImage';
import { getNewsPage } from '@/api/page/getNewsPage'
import { getNews } from '@/api/news/getNews';
import NewsContent from '@/components/layout/news/NewsContent/NewsContent';

const PAGE_SIZE = 2;

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const { bannerData, newsCategoriesData, newsData } = await getNewsPage(locale);
  
  const newsResponse = await getNews({ 
    page: 1, 
    pageSize: PAGE_SIZE 
  }, locale);
  
  console.log('Initial data:', {
    graphqlNewsCount: newsData?.length,
    restNewsCount: newsResponse.data?.length,
    pagination: newsResponse.meta?.pagination
  });

  return (
    <div>
      <HeroBannerImage banner={bannerData} />
      <NewsContent
        initialNews={newsResponse.data || []}
        categories={newsCategoriesData || []}
        initialPagination={{
          page: newsResponse.meta?.pagination?.page || 1,
          pageCount: newsResponse.meta?.pagination?.pageCount || 1,
          total: newsResponse.meta?.pagination?.total || 0
        }}
        locale={locale}
        pageSize={PAGE_SIZE}
      />
    </div>
  );
}