import Image from 'next/image';

import { HeroBannerNews } from '@/components/ui/kit/banner/HeroBannerNews/HeroBannerNews';
import { Comments } from '@/components/features/Comments/Comments';
import { ContentBlocksRenderer } from '@/components/features/ContentBlocks/ContentBlocksRenderer';
import { CommentForm } from '@/components/features/form/CommentForm/CommentForm';

import { getNewsBySlug } from '@/api/news/getNewsBySlug';
import { getCurrentUser } from '@/lib/session';
import { getComments } from '@/api/getComments';

export default async function NewsPage({ params,}: { 
  params: Promise<{ locale: string; slug: string }>;
}) {
  
  const resolvedParams = await params; 
  const { locale, slug } = resolvedParams;
  const user = await getCurrentUser();
  const news = await getNewsBySlug(slug, locale);

  if (!news) {
    return (
      <div>
        <h2>Новость не найдена</h2>
      </div>
    );
  }

  const comments = await getComments({
    contentId: news.id,
    contentVariant: 'news',
    status: 'approved'
  });

  const banner = {
    heading: news.title,
    date: news.publishDate,
    image: news.image,
    news_category: news.news_category,
    commentsCount: Array.isArray(news.comments) ? news.comments.length : 0,
  };

  return (
    <article>
      <HeroBannerNews banner={banner} />
      <div className="container">
        {news.image?.url && (
          <Image
            src={`http://localhost:1337${news.image.url}`}
            alt={news.title}
            width={100}
            height={100}
            className="w-full h-auto rounded-sm -mt-19.5"
          />
        )}
      </div>
      
      <div className="w-[942px] max-w-[100%] pl-4 pr-4 m-auto pt-8">
        {news.content && news.content.length > 0 && (
          <ContentBlocksRenderer blocks={news.content} />
        )}
        
        <Comments className="pt-20" items={comments} />

        <CommentForm
          contentVariants="news"
          currentUser={user}
          contentId={news.id}
        />
      </div>
    </article>
  );
}