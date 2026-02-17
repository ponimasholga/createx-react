'use client';

import React, { useState, useRef, useCallback } from 'react'
import { YMaps, Map, Placemark, Clusterer } from '@pbe/react-yandex-maps'
import { Store } from '@/types/product'
import { styles } from './YandexMap.styles'

export interface YandexMapProps {
  points?: Store[]
  selectedPoint?: Store | null
  onPointClick?: (point: Store) => void
  className?: string
}

export function YandexMap({
  points = [],
  selectedPoint,
  onPointClick,
  className,
}: YandexMapProps) {
  const slots = styles();

  const [mapState, setMapState] = useState({
    center: [55.751574, 37.573856] as [number, number],
    zoom: 10
  })

  const mapInstanceRef = useRef<any>(null);

  const clusterOptions = {
    preset: 'islands#invertedBlueClusterIcons',
    groupByCoordinates: false,
    clusterDisableClickZoom: true,
    clusterHideIconOnBalloonOpen: false,
    geoObjectHideIconOnBalloonOpen: false,
    clusterMinClusterSize: 2,
  }

  const handleMapInstance = useCallback((instance: any) => {
    if (instance) {
      mapInstanceRef.current = instance;
      
      instance.events.add('boundschange', (e: any) => {
        const newCenter = e.get('newCenter');
        const newZoom = e.get('newZoom');
        setMapState({
          center: newCenter,
          zoom: newZoom
        });
      });
    }
  }, []);

  const moveToPoint = useCallback((point: Store) => {
    if (mapInstanceRef.current) {
      const coordinates = getCoordinates(point);
      mapInstanceRef.current.setCenter(coordinates, 15, {
        duration: 300,
      });
    }
  }, []);

  const getCoordinates = (point: Store): [number, number] => {
    if (Array.isArray(point.coordinates)) {
      return point.coordinates as [number, number];
    }
    
    if (point.coordinates && typeof point.coordinates === 'object') {
      const coords = point.coordinates as any;
      return [coords.lat, coords.lng];
    }
    
    return [55.751574, 37.573856];
  };

  const handlePointClick = (point: Store) => {
    console.log('Клик по точке на карте:', point.name);
    
    if (onPointClick) {
      onPointClick(point);
    }
    
    moveToPoint(point);
  };

  const getPointPreset = (point: Store) => {
    console.log('point', point)
    const title = point.name.toLowerCase();
    
    if (title.includes('постамат') || title.includes('боксберри')) {
      return 'islands#blueCircleDotIcon';
    } else if (title.includes('сдэк')) {
      return 'islands#darkGreenCircleDotIcon';
    } else if (title.includes('пункт выдачи')) {
      return 'islands#darkOrangeCircleDotIcon';
    } else if (title.includes('магазин')) {
      return 'islands#brownCircleDotIcon';
    }
    
    return selectedPoint?.documentId === point.documentId 
      ? 'islands#redCircleDotIcon' 
      : 'islands#blueCircleDotIcon';
  };

  const getPointIconColor = (point: Store) => {
    if (selectedPoint?.documentId === point.documentId) {
      return '#ff0000';
    }
    
    const title = point.name.toLowerCase();
    if (title.includes('постамат')) return '#1e90ff';
    if (title.includes('сдэк')) return '#228b22';
    if (title.includes('пункт выдачи')) return '#ff8c00';
    if (title.includes('магазин')) return '#8b4513';
    
    return '#1e90ff';
  };

  const formattedPoints = points.map(point => {
    const coordinates = getCoordinates(point);
    
    return {
      ...point,
      coordinates,
      preset: getPointPreset(point),
      iconColor: getPointIconColor(point)
    };
  });

  const handleClusterClick = useCallback((event: any) => {
    const cluster = event.get('target');
    
    const geoObjects = cluster.properties.get('geoObjects');
    
    if (geoObjects && geoObjects.length === 1) {
      const point = geoObjects[0].properties.get('pointData');
      if (point && onPointClick) {
        onPointClick(point);
      }
    } else {
      const count = cluster.properties.get('geoObjects').length;
      const balloonContent = `
        <div style="padding: 10px;">
          <strong>${count} пунктов</strong>
        </div>
      `;
      
      cluster.balloon.open(balloonContent);
    }
  }, [onPointClick]);

  return (
    <div className={`${slots.base()} ${className || ''}`}>
      <YMaps
        query={{
          apikey: process.env.NEXT_PUBLIC_YANDEX_MAPS_API_KEY,
          lang: 'ru_RU',
          load: 'package.full'
        }}
      >
        <Map 
          width="100%"
          height="100%"
          state={mapState}
          instanceRef={handleMapInstance}
          onLoad={() => console.log('Карта загружена с кластеризацией')}
          modules={['geoObject.addon.balloon', 'geoObject.addon.hint', 'clusterer.addon.balloon']}
        >
          <Clusterer
            options={clusterOptions}
            onClick={handleClusterClick}
          >
            {formattedPoints.map((point) => (
              <Placemark 
                key={point.documentId}
                geometry={point.coordinates}
                onClick={() => handlePointClick(point)}
                properties={{
                  pointData: point,
                  balloonContentHeader: point.name,
                  balloonContentBody: `
                    <div style="margin: 10px 0;">
                      <strong>Адрес:</strong> ${point.address}<br/>
                      ${point.schedule ? `<strong>Часы работы:</strong> ${point.schedule}<br/>` : ''}
                    </div>
                  `,
                  hintContent: point.address,
                  iconCaption: point.name.length > 30 ? point.name.substring(0, 30) + '...' : point.name,
                }}
                options={{
                  preset: point.preset,
                  iconColor: point.iconColor,
                  hasBalloon: true,
                  openBalloonOnClick: false,
                  hideIconOnBalloonOpen: false,
                }}
                modules={['geoObject.addon.balloon', 'geoObject.addon.hint']}
              />
            ))}
          </Clusterer>
        </Map>
      </YMaps>
    </div>
  );
}