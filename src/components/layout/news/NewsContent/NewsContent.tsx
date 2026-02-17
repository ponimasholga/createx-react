'use client';

import { useState } from 'react';
import { NewsType, NewsCategory } from '@/types/strapi';
import { NewsList } from '@/components/features/NewsList/NewsList';
import { NewsFilter } from '@/components/features/NewsFilter/NewsFilter';
import Pagination from '@/components/features/Pagination/Pagination'; 
import { getNews } from '@/api/news/getNews';
import { useTranslations } from 'next-intl';

interface NewsContentProps {
  initialNews: NewsType[];
  categories: NewsCategory[];
  initialPagination: {
    page: number;
    pageCount: number;
    total: number;
  };
  locale: string;
  pageSize: number;
}

export default function NewsContent({ 
  initialNews, 
  categories, 
  initialPagination,
  locale,
  pageSize = 2
}: NewsContentProps) {
  const [news, setNews] = useState(initialNews);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(initialPagination.page);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState(initialPagination);

  console.log('NewsContent props:', {
    initialNewsLength: initialNews.length,
    pageSize,
    initialPagination
  });

  const loadNews = async (page: number, categoryId: string = selectedCategory) => {
    setLoading(true);
    
    try {
      const response = await getNews(
        {
          categoryId: categoryId !== 'all' ? categoryId : undefined,
          page,
          pageSize
        },
        locale
      );
      
      console.log('API Response:', {
        requestedPage: page,
        requestedPageSize: pageSize,
        receivedCount: response.data?.length,
        meta: response.meta
      });
      
      setNews(response.data || []);
      setCurrentPage(page);
      
      if (response.meta?.pagination) {
        setPagination({
          page: response.meta.pagination.page,
          pageCount: response.meta.pagination.pageCount,
          total: response.meta.pagination.total
        });
      }
      
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    } catch (error) {
      console.error('Error loading news:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = async (categoryId: string) => {
    setSelectedCategory(categoryId);
    await loadNews(1, categoryId);
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > pagination.pageCount || page === currentPage) return;
    loadNews(page);
  };

  const t = useTranslations('common');

  return (
    <div className="pt-30 container">
      <h2 className="heading-2 mb-10">{t('categories')}</h2>
      
      <NewsFilter 
        categories={categories} 
        currentCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        loading={loading}
      />
      
      {loading && (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <p className="mt-2">Загрузка...</p>
        </div>
      )}
      
      {!loading && <NewsList locale={locale} items={news} />}

      <Pagination 
        currentPage={currentPage}
        totalPages={pagination.pageCount}
        onPageChange={handlePageChange}
        maxVisiblePages={5} 
      />
    </div>
  );
}