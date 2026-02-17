'use client';

import React, {useState} from 'react';
import Link from 'next/link';
import Image from 'next/image';

import { Heart } from 'lucide-react';

import { AddToCartButton } from '@/components/ui/kit/AddToCartButton/AddToCartButton';
import { Stars } from '@/components/ui/kit/Stars/Stars';
import { Price } from '@/components/ui/kit/Price/Price';

import { Swiper as SwiperClass } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade, Pagination } from 'swiper/modules';

import { useFavorites } from '@/contexts/FavoritesContext';

import { useTranslations } from 'next-intl';

import { ProductPreview } from '@/types/product';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import { styles } from './Product.styles';

export interface ProductProps {
  product: ProductPreview;
  viewMode?: 'grid' | 'list';
}

export function Product({ product, viewMode='grid' }: ProductProps) {
  const slots = styles();
  const t = useTranslations('common');

  const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(null);
  
  const {
    isFavorite, toggleFavorite
  } = useFavorites();

  const handleToggle = async () => {
    try {
      await toggleFavorite(product.documentId);
    } catch (err) {
      console.error('Error toggling favorite:', err);
    }
  };
  

  const isProductFavorite = isFavorite(product.documentId);

  return (
    <div className={slots.base({ viewMode })}>
      <Heart 
        size={18}
        onClick={handleToggle}
        className={slots.heart({
          favorite: isProductFavorite
        })}
      />

      <Link href={product.url} className={slots.gallery({ viewMode })}>
        <Swiper
          modules={[EffectFade, Pagination]}
          effect="fade"
          slidesPerView={1}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          onSwiper={setSwiperInstance}
        >
          {product.images.map((image, index) => (
            <SwiperSlide key={index}>
              <Image
                key={index}
                width={320}
                height={320}
                alt={product.title}
                src={image.url}
                priority={index === 0}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </Link>
      <div className={slots.body({ viewMode })}>
        <div className={slots.attr()}>
          Арт. {product.article}
        </div>
        <Link href={`/catalog/${product.slug || product.documentId}`} className={slots.title()}>
          {product.title}
        </Link>
        <div className={slots.description()}>
          {product.description}
        </div>
        <div className={slots.rating()}>
          <Stars rating={product.rating || 0} size={15}/>
            {product.reviews_count > 0 ? (
              <span className={slots.ratingText()}>{product.reviews_count} {product.reviews_count === 1 ? t('review_one') : t('review_many')}</span>
              ) : (
              <span  className={slots.ratingText()}>{t('not_review')}</span>
          )}
        </div>
        
      </div>
      <div className={slots.bottom({ viewMode })}>
          <div className={slots.priceWrap()}>
            {product.price && (
              <Price 
                basePrice={product.price} 
                oldPrice={product.old_price} 
                discountPercent={product.discount}
              />
            )}
          </div>
        
        <div className={slots.action()}>
          <AddToCartButton
            productId={product.documentId}
            productName={product.title}
            price={product.price}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
}