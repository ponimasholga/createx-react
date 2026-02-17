


import { HeroBannerImage } from '@/components/ui/kit/banner/HeroBannerImage/HeroBannerImage';
import { getNewsPage } from '@/api/page/getNewsPage'
import { getNews } from '@/api/news/getNews';
import { getNewsCategory } from '@/api/news/getNewsCategory';
import NewsContent from '@/components/layout/news/NewsContent/NewsContent';

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const page = await getNewsPage(locale);
  const bannerData = {
    title: page.title, 
    description: page.description,
    poster: {
      id: page.poster?.id,
      url: page.poster?.url ?? null,
    }
  };

  const [newsData, categoriesData] = await Promise.all([
    getNews({ page: 1}, locale ),
    getNewsCategory()
  ]);

  const initialNews = newsData.data;
  const categories = categoriesData;
  const initialHasMore = newsData.meta.pagination.page < newsData.meta.pagination.pageCount;

  return (
    <div>
      <HeroBannerImage banner={bannerData} />
      <NewsContent 
        initialNews={initialNews}
        categories={categories}
        initialHasMore={initialHasMore}
      />
    </div>
  );
}