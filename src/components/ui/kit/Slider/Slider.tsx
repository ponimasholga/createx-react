'use client';

import React, { useState, useRef } from 'react';
import { styles } from './Slider.styles';
import { ImageType } from '@/types/strapi';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Swiper as SwiperClass } from 'swiper';
import { EffectFade, Thumbs, Autoplay, Pagination, Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/thumbs';
import 'swiper/css/navigation';

import Image from 'next/image';

export interface SliderProps {
  images: ImageType[];
  thumb: boolean;
  lineArrow?: boolean;
  className?: string;
}

export function Slider({ images, thumb, className, lineArrow }: SliderProps) {
  const slots = styles({});
  const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);
  const prevRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLDivElement>(null);
  const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(null);
  if (!Array.isArray(images) || images.length === 0) {
    return null;
  }

  console.log('images', images)

  return (
    <div className={slots.base({ className })}>
      <Swiper
        modules={[EffectFade, Autoplay, Pagination, Navigation, ...(thumb ? [Thumbs] : [])]}
        effect="fade"
        slidesPerView={1}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        thumbs={thumb ? { swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null } : undefined}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
      >
        {images.map((image, index) => (
          <SwiperSlide key={index}>
            <div className={slots.imageWrap()}>
              <Image src={image.url} width={1230} className={slots.image()} height={500} alt="picture" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className={slots.arrowWrap({
        lineArrow: lineArrow
      })}>
        <div ref={prevRef} className={slots.arrow()}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path className={slots.arrowPath()}   d="M9.20711 17.2071C8.81658 17.5976 8.18342 17.5976 7.79289 17.2071L3.29289 12.7071C2.90237 12.3166 2.90237 11.6834 3.29289 11.2929L7.79289 6.79289C8.18342 6.40237 8.81658 6.40237 9.20711 6.79289C9.59763 7.18342 9.59763 7.81658 9.20711 8.20711L6.41421 11L20 11C20.5523 11 21 11.4477 21 12C21 12.5523 20.5523 13 20 13L6.41421 13L9.20711 15.7929C9.59763 16.1834 9.59763 16.8166 9.20711 17.2071Z" />
          </svg>
        </div>
        <div ref={nextRef} className={slots.arrow()}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path className={slots.arrowPath()}   d="M14.7929 6.79289C15.1834 6.40237 15.8166 6.40237 16.2071 6.79289L20.7071 11.2929C21.0976 11.6834 21.0976 12.3166 20.7071 12.7071L16.2071 17.2071C15.8166 17.5976 15.1834 17.5976 14.7929 17.2071C14.4024 16.8166 14.4024 16.1834 14.7929 15.7929L17.5858 13H4C3.44772 13 3 12.5523 3 12C3 11.4477 3.44772 11 4 11H17.5858L14.7929 8.20711C14.4024 7.81658 14.4024 7.18342 14.7929 6.79289Z"/>
          </svg>
        </div>
      </div>

      {thumb && (
        <Swiper
          modules={[Thumbs]}
          onSwiper={setThumbsSwiper}
          slidesPerView={Math.min(images.length, 10)}
          watchSlidesProgress
          style={{ marginTop: 10 }}
        >
          {images.map((image, index) => (
            <SwiperSlide key={`thumb-${index}`} style={{ cursor: 'pointer' }}>
              <div className={slots.imageThumbsWrap()}>
                <Image src={image.url} width={100} height={100} alt="thumbnail" className={slots.image()}/>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
       )}
    </div>
  );
}