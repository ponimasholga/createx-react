'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';

import { HeroBannerAttributes } from '@/types/strapi'

import { Swiper, SwiperSlide } from 'swiper/react';
import { Swiper as SwiperClass } from 'swiper';
import { EffectFade, Pagination, Navigation } from 'swiper/modules';
import { useTranslations } from 'next-intl';

import { styles } from './HeroBanner.styles';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import Link from 'next/link';

export interface HeroBannerProps {
  slides: HeroBannerAttributes[]
}

export function HeroBanner({
  slides
  }: HeroBannerProps) {

  const slots = styles();
  const t = useTranslations();

  const prevRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLDivElement>(null);
  const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(null);
  const [activeIndex, setActiveIndex] = useState(1);

  useEffect(() => {
    if (
      swiperInstance &&
      swiperInstance.params.navigation && 
      typeof swiperInstance.params.navigation !== 'boolean' &&
      prevRef.current &&
      nextRef.current
    ) {
      swiperInstance.params.navigation.prevEl = prevRef.current;
      swiperInstance.params.navigation.nextEl = nextRef.current;
  
      swiperInstance.navigation.destroy();
      swiperInstance.navigation.init();
      swiperInstance.navigation.update();
    }
  }, [swiperInstance]);

  const handlerSlideChange = (swiper: SwiperClass) => {
    setActiveIndex(swiper.activeIndex)
  }

  const formatSlideNumber = (index: number) => {
    return (index+1).toString().padStart(2,'0')
  }

  return (
    <section className={slots.base()}>
      <Swiper
        modules={[EffectFade, Pagination, Navigation]}
        effect="fade"
        slidesPerView={1}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        onSwiper={setSwiperInstance}
        onSlideChange={handlerSlideChange}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            
            <div className={slots.slide()} >
              {slide.poster?.url && (
                <Image
                  src={`http://localhost:1337${slide.poster.url}`}
                  alt={slide.title}
                  width={1920}
                  height={988}
                  className={slots.poster()}
                />
              )}
              <div className={slots.slideWrap()} >
                <div className={slots.title()} >
                  <span className='block'>CREATE<span className='text-primary'>X</span></span>
                  {slide.title}
                </div>
                <div className={slots.description()} >
                  {slide.description}
                </div>
                <div className={slots.btnWrap()} >
                  <Link className='link-white' href='/'>
                    {t('banner.hero_banner.learn_more_about_us')}
                  </Link>
                  <Link className='link-primary-full' href='/'>
                    {t('banner.hero_banner.submit_request')}
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className={slots.dotsBlock()}>
        {slides.map((_, index) => (
          <button
            key={index}
            className={slots.dotsItem({active: index === activeIndex})}
            onClick={() => swiperInstance?.slideTo(index)}
          >
            {formatSlideNumber(index)}
          </button>
        ))}
      </div>
      <div className={slots.arrowWrap()}>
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
    </section>
  );
}
