'use client';

import React, { useState } from 'react';
import Link from 'next/link';

import { Stars } from '@/components/ui/kit/Stars/Stars';

import { useTranslations } from 'next-intl';

import { SafeUser } from '@/lib/session';
import { ReviewProductDetailType } from '@/types/product'

import { styles } from './ReviewProductDetail.styles';

export interface ReviewProductDetailProps {
  reviews?: ReviewProductDetailType[];
  isAuth: SafeUser | null;
  totalReviews: number;
  averageRating: number;
}

export function ReviewProductDetail({
  reviews,
  isAuth,
  totalReviews,
  averageRating
}: ReviewProductDetailProps) {
  const slots = styles();
  const t = useTranslations('review');
  const [visibleReviews, setVisibleReviews] = useState(3);

  const handleShowMore = () => {
    setVisibleReviews(prev => prev + 3);
  };

  return (
    <section className={slots.base()}>
      {reviews && reviews.length > 0 ? (
        <div className={slots.wrap()}>
          <div className={slots.header()}>
            <div className={slots.headerInfo()}>
              <div className={slots.headerStars()}>
                <span className={slots.headerRating()}>
                  {averageRating.toLocaleString('ru-RU', { 
                    minimumFractionDigits: 1, 
                    maximumFractionDigits: 1 
                  })}
                </span>
                <Stars rating={averageRating} size={24}/>
              </div>
              {t('base_on')} {totalReviews} {totalReviews === 1 ? t('rate_one') : t('rate_many')}
            </div>
            
            {isAuth && (
              <div className={slots.writeReviewWrapper()}>
                <button className={slots.writeReviewButton()}>
                  {t('write_review')}
                </button>
              </div>
            )}
          </div>

          <div className={slots.reviewsList()}>
            {reviews.slice(0, visibleReviews).map((review) => (
              <article className={slots.review()} key={review.id}>
                <div className={slots.reviewHeader()}>
                  <div className={slots.authorInfo()}>
                    <div className={slots.author()}>
                      {review.user.username}
                    </div>
                    <div className={slots.date()}>
                      {review.date}
                    </div>
                  </div>
                  <Stars rating={review.rating || 0} size={18}/>
                </div>

                <div className={slots.reviewText()}>
                  {review.message}
                </div>

                {review.advantages && review.advantages.trim() !== '' && (
                  <div className={slots.prosCons()}>
                    <div className={slots.prosTitle()}>
                      {t('advantages')}:
                    </div>
                    <div className={slots.prosText()}>
                      {review.advantages}
                    </div>
                  </div>
                )}

                {review.flaws && review.flaws.trim() !== '' && (
                  <div className={slots.prosCons()}>
                    <div className={slots.prosTitle()}>
                      {t('flaws')}:
                    </div>
                    <div className={slots.prosText()}>
                      {review.flaws}
                    </div>
                  </div>
                )}
              </article>
            ))}

            {visibleReviews < reviews.length && (
              <div className={slots.showMoreWrapper()}>
                <button
                  className={slots.showMoreButton()}
                  onClick={handleShowMore}
                >
                  Показать еще отзывы
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className={slots.noReviews()}>
          <p>{t('not_reviews')}</p>
          
          {isAuth && (
            <div className={slots.writeReviewWrapper()}>
              <button className={slots.writeReviewButton()}>
                {t('write_review')}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
