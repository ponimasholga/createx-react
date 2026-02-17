'use client';

import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { styles } from './Facts.styles';
import { FactType } from '@/types/strapi';
import { useTranslations } from 'next-intl';

export interface FactsProps {
  items: FactType[];
}

const CircularBorder = ({ 
  percentage, 
  isVisible,
  color
}: { 
  percentage: number;
  color: string;
  isVisible: boolean;
}) => {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  
  return (
    <svg 
      width="148" 
      height="148" 
      viewBox="0 0 148 148"
      className="absolute top-0 left-0"
      style={{ 
        transform: 'rotate(-90deg)',
        overflow: 'visible',
      }}
    >
      <circle
        cx="74"
        cy="74"
        r={radius}
        stroke={color}
        opacity="0.3"
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
      />
      <circle
        cx="74"
        cy="74"
        r={radius}
        strokeWidth="8"
        stroke={color}
        fill="none"
        strokeDasharray={circumference}
        strokeDashoffset={isVisible ? strokeDashoffset : circumference}
        strokeLinecap="round"
        style={{
          transition: 'stroke-dashoffset 2.5s ease-out',
        }}
      />
    </svg>
  );
};

const FactItem = ({ 
  item,
  color
}: { 
  item: FactType; 
  index: number; 
  color: string;
}) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
    rootMargin: '0px 0px -50px 0px',
  });

  const slots = styles();
  const percentage = (item.value * 100)/item.fullValue;
  
  return (
    <div className={slots.item()} ref={ref}>
      <div className={slots.itemNumberWrap()}>
        <CircularBorder color={color} percentage={percentage} isVisible={inView} />

        <div className={slots.itemNumber()}>
          {inView ? (
            <CountUp
              start={0}
              end={item.value}
              duration={2.5}
              decimals={String(item.value).includes('.') ? 1 : 0}
              separator=" "
              delay={0}
            >
              {({ countUpRef }) => <span ref={countUpRef} />}
            </CountUp>
          ) : (
            <span>0{String(item.value).includes('.') ? '.0' : ''}</span>
          )}
          {item.symbol && <span>{item.symbol}</span>}
        </div>
      </div>  
      <div className={slots.itemTitle()}>
        {item.title}
      </div>
    </div>
  );
};

export function Facts({ items }: FactsProps) {
  const slots = styles();
  const t = useTranslations('facts-section');
  
  const maxValue = Math.max(...items.map(item => parseFloat(String(item.value))));
  
  return (
    <section className={slots.base()}>
      <div className={slots.wrap()}>
        <h2 className={slots.title()}>{t('title')}</h2>
        <div className={slots.list()}>
          {items.map((item, index) => (
            <FactItem 
              key={index}
              item={item}
              color={item.color}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}