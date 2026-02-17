'use client';

import React, { useState } from 'react';
import Image from 'next/image';

import { Input } from '@/components/ui/form/Input/Input';
import { DeliveryModal } from '@/components/features/DeliveryModal/DeliveryModal';
import { Back } from '@/components/ui/kit/Back/Back';

import { useCart } from '@/contexts/CartContext'

import { useAuth } from '@/hooks/useAuth';

import { useTranslations } from 'next-intl';

import { CartItem } from '@/types/cart'

import { styles } from '../CheckoutPage/CheckoutPage.styles';

interface CheckoutPageProps {
  locale: string;
}

export function CheckoutPage({
}: CheckoutPageProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedPoint, setSelectedPoint] = useState<any>(null)
  const { user, logout, isLoading } = useAuth();
  const { cart, cartCount } = useCart();

  console.log("user Checkout", user)

  const t = useTranslations('checkout');
  const tForm = useTranslations('form');
  const slots = styles();

  return (
    <div className={slots.base()}>
      <div className={slots.topPage()}>
        <Back 
          link="/catalog"
        />
        <h1 className={slots.heading()}>{t('heading')}</h1>
     </div>
     
      <pre>{JSON.stringify(cart, null, 2)}</pre>
     
     <div className={slots.wrap()}>
      <div className={slots.body()}>
        

        <div className={slots.block()}>
          <div className={slots.blockTitle()}>
            {t('method_of_obtaining')}
          </div>
          <div className={slots.blockInfo()}>
            {t('method_of_obtaining_text')}
          </div>
          {!selectedPoint && (
            <button className='link-primary-full cursor-pointer' onClick={() => setIsModalOpen(true)}>
              {selectedPoint 
                ? `Выбран: ${selectedPoint.title}`
                : 'Выбрать пункт самовывоза'
              }
            </button>
          )}

           {selectedPoint && (
            <div className={slots.selectPoint()}>
              <div className={slots.selectPointWrap()}>
                <div className={slots.selectPointIcon()}>
                  <svg width="24" height="24" viewBox="2 2 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity="0.2" d="M12 2.25C10.0109 2.25 8.10322 3.04018 6.6967 4.4467C5.29018 5.85322 4.5 7.76088 4.5 9.75C4.5 16.5 12 21.75 12 21.75C12 21.75 19.5 16.5 19.5 9.75C19.5 7.76088 18.7098 5.85322 17.3033 4.4467C15.8968 3.04018 13.9891 2.25 12 2.25V2.25ZM12 12.75C11.4067 12.75 10.8266 12.5741 10.3333 12.2444C9.83994 11.9148 9.45542 11.4462 9.22836 10.8981C9.0013 10.3499 8.94189 9.74667 9.05764 9.16473C9.1734 8.58279 9.45912 8.04824 9.87868 7.62868C10.2982 7.20912 10.8328 6.9234 11.4147 6.80764C11.9967 6.69189 12.5999 6.7513 13.148 6.97836C13.6962 7.20542 14.1648 7.58994 14.4944 8.08329C14.8241 8.57664 15 9.15666 15 9.75C15 10.5456 14.6839 11.3087 14.1213 11.8713C13.5587 12.4339 12.7956 12.75 12 12.75Z" fill="var(--text-secondary)"></path><path d="M5.25 21.75H18.75" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M12 12.75C13.6569 12.75 15 11.4069 15 9.75C15 8.09315 13.6569 6.75 12 6.75C10.3431 6.75 9 8.09315 9 9.75C9 11.4069 10.3431 12.75 12 12.75Z" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"></path><path d="M19.5 9.75C19.5 16.5 12 21.75 12 21.75C12 21.75 4.5 16.5 4.5 9.75C4.5 7.76088 5.29018 5.85322 6.6967 4.4467C8.10322 3.04018 10.0109 2.25 12 2.25C13.9891 2.25 15.8968 3.04018 17.3033 4.4467C18.7098 5.85322 19.5 7.76088 19.5 9.75V9.75Z" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"></path></svg>
                </div>
                <div className={slots.selectPointBody()}>
                  <div className={slots.selectPointTitle()}>{selectedPoint.title}</div>
                  <div className={slots.selectPointAddress()}>{selectedPoint.address}</div> 
                </div> 
              </div>
              <div className={slots.selectPointChange()} onClick={() => setIsModalOpen(true)}>
                {t('change')}
              </div> 
            </div> 
          )}
          
        </div>

        <div className={slots.block()}>
          <div className={slots.blockTitle()}>
            {t('products')}
          </div>
          <div className={slots.list()}>
            {cart && (
              cart.items.map((item: CartItem, index: number) => (
                <div key={index} className={slots.product()}>
                  {item.product.images && (
                    <Image
                      src={item.product.images[0].url}
                      alt={item.product.title}
                      width={60}
                      height={60}
                    />
                  )}
                  <div className={slots.productCount()}>
                    {item.product.cartQuantity} {t('pcs')}
                  </div>
                </div>
                ))
              )}
          </div>
        </div>
        
        <div className={slots.block()}>
          <div className={slots.blockTitle()}>
            {t('payment_method')}
          </div>
        </div>

        <div className={slots.block()}>
          <div className={slots.blockTitle()}>
            {t('recipient')}
          </div>
          <div className={slots.form()}>
            <Input 
              label={tForm('name')}
              placeholder={tForm('your_name')}
              required={true}
              colorScheme="white"
              value={user?.username}
            />

            <Input 
              label={tForm('email')}
              placeholder={tForm('your_working_email')}
              required={true}
              colorScheme="white"
              value={user?.email}
            />
            </div>
          </div>
       </div>

       <div className={slots.aside()}>
         <div className={slots.asideTop()}>
            <span className={slots.asideTitle()}>{t('our_order')}</span>
         </div>
         <div className={slots.asideTotal()}>
            <span>Товары ({cartCount}) шт.</span> {cart && (<span>{cart.total} ₽</span>)}
          </div>
          <div className={slots.asidePrice()}>
            <span>{t('total')}</span> <span>{cart.total} ₽</span>
          </div>
          
       </div>
     
     </div>
     <DeliveryModal 
      isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSelectPoint={(point) => {
          setSelectedPoint(point)
          console.log('Выбран пункт:', point)
        }}
     />
    </div>
  );
}