'use client';

import React, { useState, useRef, useEffect } from 'react';

import { Swiper as SwiperClass } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade, Autoplay, Pagination, Navigation } from 'swiper/modules';

import Image from 'next/image';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';

import { HistoryAttributes } from '@/types/strapi'

import { styles } from './History.styles';

export interface HistoryProps {
  items: HistoryAttributes[];
}

export function History({
  items,
}: HistoryProps) {

  const prevRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLDivElement>(null);
  const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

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
  }, [swiperInstance, activeIndex]);

  const handleDateClick = (index: number) => {
    setActiveIndex(index);
    if (swiperInstance) {
      swiperInstance.slideTo(0);
    }
  };

  const slots = styles();

  const activeItem = items[activeIndex];

  return (
    <div className={slots.base()}>
      <div className={slots.container()}>
        <h2 className={slots.heading()}>Our history</h2>
        <div className={slots.body()}>
          <div className={slots.aside()}>
            {items.map((item, index) => (
              <div 
                key={index}
                className={slots.date({
                  active: index === activeIndex
                })}
                onClick={() => handleDateClick(index)}
              >
                {item.date}
              </div>
            ))}
          </div>
          <div className={slots.galleryWrap()}>
            {activeItem && (
              <div className={slots.gallery()}>
                <Swiper
                  modules={[EffectFade, Autoplay, Pagination, Navigation]}
                  effect="fade"
                  slidesPerView={1}
                  navigation={{
                    prevEl: prevRef.current,
                    nextEl: nextRef.current,
                  }}
                  onSwiper={setSwiperInstance}
                >
                  {activeItem.gallery.map((image, indexImage) => (
                    <SwiperSlide key={image.id || indexImage}>
                      <div className={slots.galleryItem()}>
                        <div className={slots.imageWrap()}>
                          <Image
                            src={`http://localhost:1337${image.image_url.url}`}
                            alt={image.label}
                            width={810}
                            height={450}
                            className={slots.image()}
                          />
                        </div>
                        <div className={slots.label()}>
                          {image.label}
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
                <div className={slots.arrowWrap()}>
                  <div ref={prevRef} className={slots.arrow()}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path className={slots.arrowPath()} d="M9.20711 17.2071C8.81658 17.5976 8.18342 17.5976 7.79289 17.2071L3.29289 12.7071C2.90237 12.3166 2.90237 11.6834 3.29289 11.2929L7.79289 6.79289C8.18342 6.40237 8.81658 6.40237 9.20711 6.79289C9.59763 7.18342 9.59763 7.81658 9.20711 8.20711L6.41421 11L20 11C20.5523 11 21 11.4477 21 12C21 12.5523 20.5523 13 20 13L6.41421 13L9.20711 15.7929C9.59763 16.1834 9.59763 16.8166 9.20711 17.2071Z" />
                    </svg>
                  </div>
                  <div ref={nextRef} className={slots.arrow()}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path className={slots.arrowPath()} d="M14.7929 6.79289C15.1834 6.40237 15.8166 6.40237 16.2071 6.79289L20.7071 11.2929C21.0976 11.6834 21.0976 12.3166 20.7071 12.7071L16.2071 17.2071C15.8166 17.5976 15.1834 17.5976 14.7929 17.2071C14.4024 16.8166 14.4024 16.1834 14.7929 15.7929L17.5858 13H4C3.44772 13 3 12.5523 3 12C3 11.4477 3.44772 11 4 11H17.5858L14.7929 8.20711C14.4024 7.81658 14.4024 7.18342 14.7929 6.79289Z"/>
                    </svg>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}