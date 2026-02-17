'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import { Button } from '@/components/ui/Button/Button';
import { Checkbox } from '@/components/ui/form/Checkbox/Checkbox';
import { QuantitySelector } from '@/components/ui/kit/QuantitySelector/QuantitySelector';
import { Modal } from '@/components/ui/kit/Modal/Modal';
import { Price } from '@/components/ui/kit/Price/Price';

import { useCart } from '@/contexts/CartContext'
import { useTranslations } from 'next-intl';

import { CartItem } from '@/types/cart';

import { styles } from './Cart.styles';

export interface CartProps {
  locale: string;
}

export function Cart({ locale }: CartProps) {
  const slots = styles();
  const t = useTranslations('common');

  const { cart, loading, updateQuantity, clearCart } = useCart()
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [selectAll, setSelectAll] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [itemsToDelete, setItemsToDelete] = useState<string[]>([]);

  const items = cart?.items || [];  
  const totalItems = items.reduce((sum: number, item: CartItem) => sum + (item.product?.cartQuantity || 0), 0);
  const totalPrice = cart?.total || 0;

  useEffect(() => {
    if (cart?.items.length > 0) {
      const allSelected = cart.items.every((item: CartItem) => 
        selectedItems.has(item.product.documentId)
      );
      console.log('selectedItems', selectedItems)
      setSelectAll(allSelected);
    } else {
      console.log('selectedItems', selectedItems)
      setSelectAll(false);
    }
  }, [cart?.items, selectedItems]);

  const handleSelectAll = () => {
    if (!cart) return;
    
    if (selectAll) {
      setSelectedItems(new Set());
    } else {
      const allItemsIds = cart.items.map(item => item.product.documentId);

      console.log('selectedItems', selectedItems)
      setSelectedItems(new Set(allItemsIds));
    }
  };

  const handleItemSelect = (productDocumentId: string) => {
    const newSelected = new Set(selectedItems);
    
    if (newSelected.has(productDocumentId)) {
      newSelected.delete(productDocumentId);
    } else {
      newSelected.add(productDocumentId);
    }
    
    console.log('selectedItems', selectedItems)
    setSelectedItems(newSelected);
  };

  const handleDeleteSelected = () => {
    if (selectedItems.size === 0) return;
    
    const itemsList = Array.from(selectedItems);
    setItemsToDelete(itemsList);
    setShowDeleteModal(true);
  };

  const confirmDeleteSelected = async () => {
    console.log('itemsToDelete', itemsToDelete)
    try {
      await clearCart(itemsToDelete);

      setSelectedItems(new Set());
      setSelectAll(false);
      setShowDeleteModal(false);
      setItemsToDelete([]);
    } catch (error) {
      console.error('❌ Ошибка удаления:', error);
    }
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setItemsToDelete([]);
  };

  const selectedCount = selectedItems.size;

  if (loading) {
    return <div className={slots.base()}>Загрузка корзины...</div>;
  }

  return (
    <section className={slots.base()}>
      <div>
        <h1 className={slots.heading()}>{t('cart')}</h1>
        <div className={slots.wrap()}>
          <div className={slots.body()}>
            <div className={slots.total()}>
              <span>{totalItems || 0} товаров на {totalPrice || 0}₽</span>
            </div>

            <div className={slots.action()}>
              <Checkbox 
                label={t('check_all')}
                checked={selectAll}
                onChange={handleSelectAll}
                required={false}
              />
              <button 
                className={slots.deleteAll()}
                disabled={selectedCount === 0}
                onClick={handleDeleteSelected}
              >
                {t('delete_selected')}
              </button>
            </div>

            <div className={slots.list()}>
              {items.map((item: any) => {
                const product = item.product;
                
                return (
                  <div 
                    key={product.documentId}
                    className={slots.item()}
                  >
                    <Checkbox
                      checked={selectedItems.has(product.documentId)}
                      onChange={() => handleItemSelect(product.documentId)}
                      required={false}
                    />

                    <div className={slots.itemImage()}>
                      {product.images?.[0]?.url && (
                        <Image
                          src={product.images[0].url}
                          alt={product.title || 'Товар'}
                          width={120}
                          height={120}
                        />
                      )}
                    </div>
                    
                    <div className={slots.itemInfo()}>
                      <div className={slots.itemArt()}>
                        Арт. {product.article || 'N/A'}
                      </div>
                      <Link 
                        href={product.url || `/${locale}/catalog/${product.slug}`}
                        className={slots.itemName()}
                      >
                        {product.title || 'Без названия'}
                      </Link>
                      <button className={slots.delete()}>
                        {t('delete')}
                      </button>
                    </div>
                    
                    <div className={slots.priceWrap()}>
                      <Price 
                        view={'end'}
                        basePrice={product.cartItemPrice} 
                        oldPrice={product.old_price} 
                        discountPercent={product.discount}
                      />
                      <div className={slots.quantitySelector()}>
                        <QuantitySelector 
                          value={product.cartQuantity}
                          productDocumentId={product.documentId}
                          onChange={(newQuantity) => updateQuantity(product.documentId, newQuantity)}
                          size="sm" 
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div className={slots.aside()}>
            <div className={slots.asideTotal()}>
              <span>Товар ({items.length}) </span> <span>{cart.total} ₽</span>
            </div>
            <div className={slots.asidePrice()}>
              <span>{t('total')}</span> <span>{cart.total} ₽</span>
            </div>
            <Link href="/checkout" className={slots.asideBtn()}>
              {t('checkout')}
            </Link>
          </div>

        </div>
      </div>
      <Modal
        isOpen={showDeleteModal}
        onClose={cancelDelete}
        title="Удалить товары?"
        description={
          itemsToDelete.length === 1 
            ? `Вы уверены, что хотите удалить "${items.find((item: CartItem) => 
              item.product.documentId === itemsToDelete[0]
            )?.product.title}" из корзины?`
            : `Удалить ${itemsToDelete.length} выбранных товаров из корзины?`
        }
      >
        <div className={slots.modalBtn()}>
          <Button
            onClick={cancelDelete}
          >
            {t('cancel')}
          </Button>
          <Button
            onClick={confirmDeleteSelected}
            disabled={loading}
          >
            {loading ? t('deleted') : t('delete')}
          </Button>
        </div>  
      </Modal>
  </section>
  );
}
