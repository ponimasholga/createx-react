'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { Tabs } from '@/components/ui/kit/Tabs/Tabs';
import { Description } from '@/components/ui/kit/detailPage/Description/Description';
import { CopyToClipboard } from '@/components/ui/kit/CopyToClipboard/CopyToClipboard'
import { FavoriteToggleButton } from '@/components/ui/kit/FavoriteToggleButton/FavoriteToggleButton'
import { AddToCartButton } from '@/components/ui/kit/AddToCartButton/AddToCartButton';
import { AvailabilityBtn } from '@/components/catalog/ProductDetail/AvailabilityBtn/AvailabilityBtn'
import { AvailabilityModal } from './AvailabilityModal/AvailabilityModal';
import { ReviewProductDetail } from '@/components/catalog/ProductDetail/ReviewProductDetail/ReviewProductDetail'
import { ComparisonButton } from '@/components/ui/kit/ComparisonButton/ComparisonButton';
import { Attributes } from './Attributes/Attributes';
import { Stars } from '@/components/ui/kit/Stars/Stars';
import { CollectionProducts } from '@/components/catalog/ProductDetail/CollectionProducts/CollectionProducts'
import { Price } from '@/components/ui/kit/Price/Price';

import { Swiper as SwiperClass } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade, Thumbs } from 'swiper/modules';

import { useTranslations } from 'next-intl';

import { SafeUser } from '@/lib/session';
import { ProductFull, Category, Store, ProductPreview  } from '@/types/product';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/thumbs';

import { styles } from './ProductDetail.styles';
import { Modal } from '@/components/ui/kit/Modal/Modal';
import { ProductReviewForm } from '@/components/features/form/ProductReviewForm/ProductReviewForm';


interface ProductDetailProps {
  product: ProductFull;
  locale: string;
  stores: Store[];
  isAuth: SafeUser | null;
}

export function ProductDetail({ 
  product, 
  locale,
  stores,
  isAuth
}: ProductDetailProps) {
  const t = useTranslations('detail-product');
  const slots = styles();
  
  const [isOpenAvailabilityModal, setIsOpenAvailabilityModal] = useState(false);
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const countReview = (product.reviews || []).length;

  const getStoreQuantity = (store: Store): number => {
    const stock = store.stocks?.find(
      (stock) => stock.product?.slug === product.slug
    );
    return stock?.quantity || 0;
  };

  const totalQuantity = useMemo(() => {
    return stores.reduce((total, store) => {
      return total + getStoreQuantity(store);
    }, 0);
  }, [stores, product.slug]);

  const availableCities = useMemo(() => {
    const citiesSet = new Set<string>();
    
    stores.forEach(store => {
      if (getStoreQuantity(store) > 0 && store.city) {
        citiesSet.add(store.city.name);
      }
    });
    
    return Array.from(citiesSet);
  }, [stores, product.slug]);

  const handleToggleModal = () => {
    setIsOpenAvailabilityModal(!isOpenAvailabilityModal);
  };

  const handleThumbClick = (index: number) => {
    setSelectedImageIndex(index);
  };

  const productsInCollection = (product.collectionProducts || []).filter(
    (collectionProduct: ProductPreview) => collectionProduct.documentId !== product.documentId
  );

  const tabs = [
    {
      id: 1,
      label: t('description'),
      content: <Description description={product.description}/>
    },
    {
      id: 2,
      label: t('specifications'),
      content: <Attributes items={product.attributes}/>
    },
    {
      id: 3,
      label: t('products_from_the_collection'),
      content: <CollectionProducts locale={locale} products={productsInCollection}/>
    },
    {
      id: 4,
      label: t('purchased_together'),
      content: <div>{t('purchased_together')}</div>
    },
    {
      id: 5,
      label: t('similar'),
    },
    {
      id: 6,
      label: countReview > 0 ? `${t('reviews')} (${countReview})` : t('reviews'),
      content: <ReviewProductDetail isAuth={isAuth}  averageRating={product.rating} totalReviews={countReview} reviews={product.reviews}/>
    }
  ];

  return (
    <div className={slots.base()}>
      <pre>{JSON.stringify(product, null, 2)}</pre>
      <pre>{JSON.stringify(stores, null, 2)}</pre>
      <nav className="mb-8 text-sm text-gray-600">
        <a 
          href={`/${locale}/catalog`} 
          className="hover:text-black transition-colors"
        >
          {t('catalog')}
        </a>

        <span className="mx-2">/</span>
        <span className="text-gray-900 font-medium">{product.title}</span>
      </nav>

      <div className={slots.card()}>

        <div className={slots.imagesWrap()}>
          {product.images && product.images.length > 0 ? (
            <div className={slots.sliderWrap()}>
              {product.images.length > 1 && (
                <div className={slots.sliderAside()}>
                  <Swiper
                    onSwiper={setThumbsSwiper}
                    spaceBetween={8}
                    slidesPerView={4}
                    watchSlidesProgress={true}
                    direction="vertical"
                    className="h-[400px]"
                  >
                    {product.images.map((image, index) => (
                      <SwiperSlide key={index}>
                        <button 
                          onClick={() => handleThumbClick(index)}
                          className={`block w-20 h-20 rounded overflow-hidden border-2 transition-all duration-200 ${
                            selectedImageIndex === index 
                              ? 'border-blue-500' 
                              : 'border-transparent hover:border-gray-300'
                          }`}
                        >
                          <Image
                            src={image.url}
                            alt={`${product.title} - thumbnail ${index + 1}`}
                            width={80}
                            height={80}
                            className="object-cover w-full h-full"
                          />
                        </button>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              )}
              
              {/* Основной слайдер */}
              <div className={slots.sliderMain()}>
                <Swiper
                  effect="fade"
                  modules={[EffectFade, Thumbs]}
                  thumbs={{ swiper: thumbsSwiper }}
                  onSlideChange={(swiper) => setSelectedImageIndex(swiper.activeIndex)}
                  initialSlide={selectedImageIndex}
                  className="rounded-lg"
                >
                  {product.images.map((image, index) => (
                    <SwiperSlide key={index}>
                      <div className="relative aspect-square">
                        <Image
                          src={image.url}
                          alt={`${product.title} - image ${index + 1}`}
                          fill
                          className="object-contain"
                          priority={index === 0}
                        />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
                
                {/* Индикаторы */}
                {product.images.length > 1 && (
                  <div className="flex justify-center mt-4 space-x-2">
                    {product.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => handleThumbClick(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          selectedImageIndex === index 
                            ? 'bg-blue-500' 
                            : 'bg-gray-300 hover:bg-gray-400'
                        }`}
                        aria-label={`Перейти к изображению ${index + 1}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center">
              <span className="text-gray-400">{t('no_image')}</span>
            </div>
          )}
        </div>

        <div className={slots.infoWrap()}>
          <CopyToClipboard className={slots.article()} content={product.article}/>
          <h1 className={slots.heading()}>{product.title}</h1>

            <div className={slots.rating()}>
              <Stars rating={product.rating || 0} size={15}/>
               {product.reviews && product.reviews.length > 0 ? (
                  <span className={slots.ratingText()}>{product.reviews.length} {product.reviews.length === 1 ? t('review_one') : t('review_many')}</span>
                  ) : (
                  <span>{t('not_review')}</span>
                  
              )}
            </div>
          

          <div className={slots.actions()}>
            <FavoriteToggleButton 
              productDocumentId={product.documentId}
              size="md"
              isText={true}
            />

            <ComparisonButton
              productDocumentId={product.documentId}
              isText={true}
            />
          </div>
          {product.productGroup && (
            <div className={slots.variants()}>
              {product.productGroup.variants.map((variant:any, index:any) => (
                <Link href="" key={index} className={slots.variantsItem()}>
                  <Image 
                    alt={product.title} 
                    src={variant.images[0].url} 
                    width={80} 
                    height={80}
                  />
                </Link>
              ))}
            </div>
          )}
          {stores.length > 0 && (
            <div className={slots.priceWrap()}>
              {product.price && (
                <Price 
                  basePrice={product.price} 
                  oldPrice={product.old_price} 
                  discountPercent={product.discount}
                />
              )}
            </div>
          )}
          {product.documentId}
          {stores.length < 0 && (
            <AddToCartButton
              productDocumentId={product.documentId}
              price={product.price}
              className="w-full"
            />
          )}
          <AddToCartButton
            productDocumentId={product.documentId}
            price={product.price}
            className="w-full"
          />
          {product.only_online && (
            <div className={slots.online()}>
              <span className={slots.onlineTitle()}>Только онлайн-заказ</span>
              <span  className={slots.onlineText()}>Товар не продаётся в гипермаркетах, закажите его онлайн</span>
            </div>
          )}
          <div className={slots.moreInfo()}>
            <AvailabilityBtn count={stores.length} onClick={handleToggleModal}/>

            {stores.length > 0 && (
              <div className={slots.moreInfoAvailability()}>
                <div className={slots.moreInfoAvailabilityText()}>
                  {t('available_for_order')} {totalQuantity} {t('psc')}
                </div>
                {availableCities.length > 0 && (
                  <div className={slots.moreInfoAvailabilityCity()}>
                    {availableCities.length === 1 
                      ? availableCities[0]
                      : `${availableCities.length} города`
                    }
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <Tabs tabs={tabs}/>
      
      <AvailabilityModal 
        isOpen={isOpenAvailabilityModal}
        onClose={handleToggleModal}
        stores={stores}
        productSlug={product.slug}
        productName={product.title}
      />
      <Modal
        isOpen={false}>
        <ProductReviewForm 
          productDocumentId={product.documentId}
          productTitle={product.title}
        />
      </Modal>
    </div>
  );
}