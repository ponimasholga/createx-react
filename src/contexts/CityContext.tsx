'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { cityType } from '@/types/strapi';

interface CityContextType {
  currentCity: cityType | null;
  cities: cityType[];
  setCurrentCity: (city: cityType) => void;
  detectLocation: () => Promise<void>;
  isDetecting: boolean;
  locationError: string | null;
  openModal: () => void;
  closeModal: () => void;
  isModalOpen: boolean;
  
  detectedCity: cityType | null;
  isConfirmationOpen: boolean;
  openConfirmation: (city: cityType) => void;
  closeConfirmation: () => void;
  confirmCity: () => void;
  rejectCity: () => void;
}

const CITY_STORAGE_KEY = 'selected-city';
const CityContext = createContext<CityContextType | undefined>(undefined);
const STRAPI_URL = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

// Fallback города на случай ошибок
const FALLBACK_CITIES: cityType[] = [
  { 
    id: '1', 
    name: 'Москва', 
    slug: 'moscow', 
    locale: 'ru',
    coordinates: { lat: 55.7558, lng: 37.6173 },
    isPopular: true,
    isActive: true
  },
  { 
    id: '2', 
    name: 'Санкт-Петербург', 
    slug: 'spb', 
    locale: 'ru',
    coordinates: { lat: 59.9343, lng: 30.3351 },
    isPopular: true,
    isActive: true
  },
];

export function CityProvider({ children }: { children: React.ReactNode }) {
  const [cities, setCities] = useState<cityType[]>([]);
  const [currentCity, setCurrentCityState] = useState<cityType | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [detectedCity, setDetectedCity] = useState<cityType | null>(null);
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
  
  const fetchCities = useCallback(async () => {
    try {
      const response = await fetch(`${STRAPI_URL}/api/cities?populate=*`);
      
      if (!response.ok) {
        throw new Error(`Strapi error: ${response.status}`);
      }
      
      const data = await response.json();
      
      let citiesData: cityType[] = [];
      
      if (data.data && Array.isArray(data.data)) {
        citiesData = data.data.map((item: any) => {
          
          let coordinates = null;
          
          if (item.coords && typeof item.coords === 'object') {
            coordinates = item.coords;
          }

          
          return {
            id: item.id.toString(),
            name: item.name || item?.name || '',
            slug: item.slug || item?.slug || '',
            locale: item.locale || item?.locale || 'ru',
            coordinates: coordinates,
            isPopular: item.isPopular || item?.isPopular || false,
            isActive: item.isActive !== false && (item?.isActive !== false),
          };
        });
      } else if (Array.isArray(data)) {
        citiesData = data.map((item: any) => ({
          id: item.id?.toString() || '',
          name: item.name || '',
          slug: item.slug || '',
          locale: item.locale || 'ru',
          coordinates: item.coordinates || null,
          isPopular: item.isPopular || false,
          isActive: item.isActive !== false,
        }));
      }
      
      const citiesWithCoords = citiesData.filter(city => city.coordinates);
      
      
      if (citiesData.length > 0) {
        setCities(citiesData);
      } else {
       
        setCities(FALLBACK_CITIES);
      }
      
    } catch (error) {
      
      setCities(FALLBACK_CITIES);
    }
  }, [STRAPI_URL]);

  useEffect(() => {
    fetchCities();
  }, [fetchCities]);

const openModal = () => {
  setIsModalOpen(true);
};

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const saveToLocalStorage = (city: cityType) => {
    try {
      localStorage.setItem(CITY_STORAGE_KEY, JSON.stringify(city));
    } catch (error) {
    }
  };

  const loadFromLocalStorage = (): cityType | null => {
    try {
      const saved = localStorage.getItem(CITY_STORAGE_KEY);
      if (!saved) return null;

      const city = JSON.parse(saved) as cityType;
      return city;
    } catch (error) {
      return null;
    }
  };

  const setCurrentCity = (city: cityType) => {
    setCurrentCityState(city);
    saveToLocalStorage(city);
    setLocationError(null);
    closeModal();
    closeConfirmation();
  };

  const detectLocation = useCallback(async () => {
  
  if (!navigator.geolocation) {
    setLocationError('Браузер не поддерживает геолокацию');
    return;
  }

  setIsDetecting(true);
  setLocationError(null);

  try {
    const position = await new Promise<GeolocationPosition>((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        resolve,
        reject,
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
    });

    const userLat = position.coords.latitude;
    const userLng = position.coords.longitude;

    const citiesWithValidCoords = cities.filter(city => {
      if (!city.coordinates) return false;
      
      const coords = city.coordinates;
      return (
        typeof coords.lat === 'number' && 
        typeof coords.lng === 'number' &&
        !isNaN(coords.lat) && 
        !isNaN(coords.lng)
      );
    });

    if (citiesWithValidCoords.length === 0) {
      setLocationError('В базе нет городов с координатами');
      openModal();
      return;
    }

    const calculateDistanceInKm = (
      lat1: number, 
      lon1: number, 
      lat2: number, 
      lon2: number
    ): number => {
      const R = 6371;
      const dLat = (lat2 - lat1) * Math.PI / 180;
      const dLon = (lon2 - lon1) * Math.PI / 180;
      const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
        Math.sin(dLon/2) * Math.sin(dLon/2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
      return R * c;
    };

    let nearestCity: cityType | null = null;
    let shortestDistance = Infinity;
    const distances: Array<{city: string, distance: number}> = [];

    for (const city of citiesWithValidCoords) {
      const cityLat = city.coordinates!.lat;
      const cityLng = city.coordinates!.lng;
      
      const distance = calculateDistanceInKm(userLat, userLng, cityLat, cityLng);
      
      distances.push({
        city: city.name,
        distance: distance
      });

      if (distance < shortestDistance) {
        shortestDistance = distance;
        nearestCity = city;
      }
    }

    distances.sort((a, b) => a.distance - b.distance);

    if (nearestCity && nearestCity.name) {
      
      const MAX_DISTANCE_KM = 200;
      
      if (shortestDistance > MAX_DISTANCE_KM) {
        setLocationError(`Мы определили ${nearestCity.name}, но он в ${shortestDistance.toFixed(0)} км от вас. Возможно это неверно.`);
        openModal();
      } else {
        openConfirmation(nearestCity);
      }
    } else {
      setLocationError('Не удалось определить ваш город');
      openModal();
    }

  } catch (error: any) {
    if (error.code === 1) {
      setLocationError('Доступ к геолокации запрещен. Разрешите доступ в настройках браузера.');
    } else if (error.code === 2) {
      setLocationError('Не удалось получить местоположение. Проверьте подключение к интернету.');
    } else if (error.code === 3) {
      setLocationError('Время ожидания истекло. Попробуйте снова.');
    } else {
      setLocationError('Не удалось определить местоположение. Попробуйте выбрать город вручную.');
    }
    
    openModal();
    
  } finally {
    setIsDetecting(false);
  }
}, [cities]);

  const openConfirmation = (city: cityType) => {
    setDetectedCity(city);
    setIsConfirmationOpen(true);
  };

  const closeConfirmation = () => {
    setIsConfirmationOpen(false);
    setDetectedCity(null);
  };

  const confirmCity = () => {
    if (detectedCity) {
      setCurrentCity(detectedCity);
      closeConfirmation();
    }
  };

  const rejectCity = () => {
    closeConfirmation();
    openModal();
  };

  useEffect(() => {
    const savedCity = loadFromLocalStorage();
    
    if (savedCity) {
      setCurrentCityState(savedCity);
    }
  }, []);

  useEffect(() => {
    const savedCity = loadFromLocalStorage();
    
    if (!savedCity && !currentCity && cities.length > 0) {
      const timer = setTimeout(() => {
        detectLocation();
      }, 1000);
      
      return () => clearTimeout(timer);
    }
  }, [cities.length, currentCity, detectLocation]);

  const value = {
    currentCity,
    cities,
    setCurrentCity,
    detectLocation,
    isDetecting,
    locationError,
    openModal,
    closeModal,
    isModalOpen,
    
    detectedCity,
    isConfirmationOpen,
    openConfirmation,
    closeConfirmation,
    confirmCity,
    rejectCity,
  };

  return (
    <CityContext.Provider value={value}>
      {children}
    </CityContext.Provider>
  );
}

export function useCity() {
  const context = useContext(CityContext);
  
  if (context === undefined) {
    throw new Error('useCity must be used within a CityProvider');
  }
  
  return context;
}