'use client';

import React, { useState, useEffect } from 'react';
import { YandexMap } from '../YandexMap/YandexMap';

import { Input } from '@/components/ui/form/Input/Input';
import { Checkbox } from '@/components/ui/form/Checkbox/Checkbox';

import { useTranslations } from 'next-intl';

import { Store } from '@/types/strapi'

import { styles } from './DeliveryModal.styles';
import { useDebounce } from '@/hooks/useDebounce';
import { useSelectedDeliveryPoint } from '@/hooks/useSelectedDeliveryPoint';



export interface DeliveryModalProps {
  isOpen: boolean
  onClose: () => void
  onSelectPoint: (point: any) => void
}

export function DeliveryModal({ isOpen, onClose, onSelectPoint }: DeliveryModalProps) {
  const [points, setPoints] = useState<Store[]>([])
  const [filteredPoints, setFilteredPoints] = useState<Store[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [city, setCity] = useState('Ростов-на-Дону')
  const [selectedPoint, setSelectedPoint] = useState<Store | null>(null)
  const [showDetails, setShowDetails] = useState(false)
  const [deliveryMethod, setDeliveryMethod] = useState('pickup');
  const [searchQuery, setSearchQuery] = useState('');
  const [showOnlyOpen, setShowOnlyOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const { savedPoint, savePoint } = useSelectedDeliveryPoint();

  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  const t = useTranslations('delivery');
  const slots = styles();

  useEffect(() => {
    if (savedPoint && savedPoint.deliveryMethod === 'pickup') {
      setSelectedPoint(savedPoint.point);
    }
  }, [savedPoint]);

  useEffect(() => {
    if (isOpen) {
      loadPoints()
    }
  }, [isOpen])

  const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:1337';

  const loadPoints = async () => {
    setIsLoading(true);
    try {
      const query = new URLSearchParams({
        'filters[city][name][$eq]': city,
      }).toString();

      const url = `${API_URL}/api/stores?${query}`;

      const response = await fetch(url);
      const data = await response.json();

      console.log("data", data)

      setPoints(data.data || []);
      setFilteredPoints(data.data || []);
      console.log(`Загружено ${data.data?.length ?? 0} пунктов`);
    } catch (error) {
      console.error('Ошибка сети:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const isPointOpenNow = (point: Store): boolean => {
    if (!point.work_hours) return true;
    return true;
  };

  useEffect(() => {
    if (debouncedSearchQuery.trim() === '' && !showOnlyOpen) {
      setFilteredPoints(points);
      setIsSearching(false);
      return;
    }
    
    setIsSearching(true);
    
    const timer = setTimeout(() => {
      let filtered = points;
  
      if (debouncedSearchQuery.trim() !== '') {
        filtered = filtered.filter(point => 
          point.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
          point.address.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
          (point.city && point.city.toLowerCase().includes(debouncedSearchQuery.toLowerCase()))
        );
      }
      
      if (showOnlyOpen) {
        filtered = filtered.filter(point => isPointOpenNow(point));
      }
      
      setFilteredPoints(filtered);
      setIsSearching(false);
    }, 100);
    
    return () => clearTimeout(timer);
  }, [debouncedSearchQuery, points, showOnlyOpen]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleSelectPoint = (point: Store) => {
    setSelectedPoint(point);
    setShowDetails(true);
  };

  const handleMapPointClick = (point: Store) => {
    console.log('Клик по точке на карте:', point.name);
    handleSelectPoint(point);
  };

  const handleClickClose = () => {
    setShowDetails(false);
  };

  const handleConfirmSelection = () => {
    if (selectedPoint) {
      savePoint(selectedPoint, 'pickup');
      
      onSelectPoint(selectedPoint);
      onClose();
    }
  };
  
  if (!isOpen) return null;

  return (
    <div className={slots.base()}>
      <button 
        className={slots.close()}
        onClick={onClose}
        aria-label="Закрыть"
      >
        ×
      </button>
      <div className={slots.aside()}>
        <div className={slots.methodSelector({
          active: deliveryMethod === "delivery"
        })}>
          <button 
            className={slots.methodBtn({
              active: deliveryMethod === "delivery"
            })}
            onClick={() => setDeliveryMethod('delivery')}
          >
            {t('delivery')}
          </button>
          <button 
            className={slots.methodBtn({
              active: deliveryMethod === "pickup"
            })}
            onClick={() => setDeliveryMethod('pickup')}
          >
             {t('pickup')}
          </button>
        </div>
        <div className={slots.asideSection({
          active: deliveryMethod === "pickup"
        })}>
          <div className={slots.asideTitle()}>
            {t('text')}
          </div>
          <div className={slots.asideText()}>
            {t('text')}
          </div>

          <div className={slots.filtersContainer()}>
            <div className={slots.filterCheckbox()}>
              <input
                type="checkbox"
                id="showOnlyOpen"
                checked={showOnlyOpen}
                onChange={(e) => setShowOnlyOpen(e.target.checked)}
                className="h-4 w-4 text-blue-600 rounded"
              />
              <label 
                htmlFor="showOnlyOpen" 
                className="ml-2 text-sm text-gray-700 cursor-pointer"
              >
                Показывать только открытые сейчас
              </label>
            </div>
          </div>

          <div className={slots.searchContainer()}>
            <div className={slots.searchInputWrapper()}>
              <input 
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder={t('search_placeholder')}
                className={slots.searchInput()}
              />
              {isSearching && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600"></div>
                </div>
              )}
            </div>
          </div>

          {isSearching ? (
            <div className={slots.loadingState()}>
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-600 mx-auto"></div>
              <p className="text-center mt-2 text-gray-600">Ищем пункты...</p>
            </div>
          ) : filteredPoints.length === 0 && searchQuery ? (
            <div className={slots.emptyState()}>
              <p className="text-center text-gray-600">Ничего не найдено по запросу "{searchQuery}"</p>
              <button 
                onClick={() => setSearchQuery('')}
                className="text-blue-600 hover:text-blue-800 mt-2 mx-auto block"
              >
                Очистить поиск
              </button>
            </div>
          ) : (
            <ul className={slots.pointsList()}>
              {filteredPoints.map((point: Store) => (
                <li 
                  key={point.documentId}
                  className={slots.pointsSmall({
                    isOpen: isPointOpenNow(point)
                  })}
                  onClick={() => handleSelectPoint(point)}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <strong className='block'>{point.name}</strong>
                      <span className="text-sm text-gray-600">
                        {city}, {point.address}
                      </span>
                    </div>
                    <div className={slots.statusBadge({
                      isOpen: isPointOpenNow(point)
                    })}>
                      {isPointOpenNow(point) ? 'Открыто' : 'Закрыто'}
                    </div>
                  </div>
                  {point.work_hours && (
                    <div className="text-xs text-gray-500 mt-1">
                      {point.work_hours}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className={slots.asideSection({
          active: deliveryMethod === "delivery"
        })}>
          <div className={slots.asideText()}>
            {t('text_delivery')}
          </div>
          <div className={slots.asideTitle()}>
            {t('title_delivery')}
          </div>
          <div className={slots.asideForm()}>
            <Input 
              type="text"
              value={searchQuery}
              required={false}
              colorScheme="white"
              placeholder={t('locality')}
              className={slots.searchInput()}
            />
            <Checkbox 
              label={t('private_house')}
              required={false}
            />
            <Input 
              type="text"
              value={searchQuery}
              required={false}
              colorScheme="white"
              placeholder={t('apartment')}
              className={slots.searchInput()}
            />
            <Input 
              type="text"
              value={searchQuery}
              required={false}
              colorScheme="white"
              placeholder={t('floor')}
              className={slots.searchInput()}
            />
            <Input 
              type="text"
              value={searchQuery}
              required={false}
              colorScheme="white"
              placeholder={t('entrance')}
              className={slots.searchInput()}
            /> 
            <div className={slots.asideFormTitle()}>
              {t('availability_elevator')}
            </div>
          </div>
          
      </div>
    </div>

      {showDetails && selectedPoint && (
        <div className={slots.detailsPanel()}>
          <div className={slots.detailsClose()}
            onClick={handleClickClose}  
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" >
              <path d="M15 18l-6-6 6-6"/>
            </svg>
            {t('back')}
          </div>
          <div className={slots.detailsContent()}>
            <h3 className={slots.detailsTitle()}>
              {selectedPoint.name}
              <span className={slots.detailsCity()}> • {city}</span>
            </h3>
          </div>
          <div className={slots.detailsInfo()}>
            <div className={slots.detailsSection()}>
              <h4 className={slots.detailsSubtitle()}><b>{t('address')}</b>: </h4>
              <p className={slots.detailsText()}>{selectedPoint.address}</p>
            </div>
          </div>
          {selectedPoint.phone && (
            <div className={slots.detailsSection()}>
              <h4 className={slots.detailsSubtitle()}><b>{t('phone')}</b>: </h4>
              <p className={slots.detailsText()}>{selectedPoint.phone}</p>
            </div>
          )}
          {selectedPoint.work_hours && (
            <div className={slots.detailsSection()}>
              <h4 className={slots.detailsSubtitle()}><b>{t('work_hours')}</b>: </h4>
              <p className={slots.detailsText()}>{selectedPoint.work_hours}</p>
            </div>
          )}
          
          {/* Индикатор ранее выбранного пункта */}
          {savedPoint?.point?.documentId === selectedPoint?.documentId ? (
            <div className="mb-4 p-3 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center gap-2 text-green-700 text-sm">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Вы уже выбирали этот пункт ранее
              </div>
            </div>
          ) : (
            <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <div className="text-sm text-blue-700">
                Этот пункт будет сохранен для быстрого выбора в будущем
              </div>
            </div>
          )}
          
          <button
            onClick={handleConfirmSelection}
            className={slots.confirmButton()}
          >
            {t('select_this_point')}
          </button>
        </div>
      )}

      <div className={slots.map()}>
        <YandexMap 
          points={points}
          onPointClick={handleMapPointClick}
          selectedPoint={selectedPoint}
        />
      </div>
    </div>
  );
}