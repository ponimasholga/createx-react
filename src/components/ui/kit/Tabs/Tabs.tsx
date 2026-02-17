'use client';

import React, { useState } from 'react';
import { styles } from './Tabs.styles';

interface Tab {
  id: number;
  label: string;
  icon?: string;
  content: React.ReactNode;
}

export interface TabsProps {
  tabs: Tab[];
  onTabChange?: (tabId: number) => void;
  className?: string;
}

export function Tabs({ tabs, onTabChange, className }: TabsProps) {

  const [activeTab, setActiveTab] = useState(1);
  const slots = styles();

  const handleTabChange = (tabId: number) => {
    setActiveTab(tabId);
    onTabChange?.(tabId);
  };

  return (
    <div className={slots.base({ className })}>
      <div className={slots.head()}>
        {tabs.map(tab => {
          const isActive = tab.id === activeTab;
          return (
            <div
              key={tab.id}
              className={slots.headItem({
                active: isActive 
              })}
              onClick={() => handleTabChange(tab.id)}
              style={{ cursor: 'pointer' }}
            >
              {tab.label}
            </div>
          );
        })}
      </div>
      <div className={slots.body()}>
        {tabs.map(tab => {
          const isActive = tab.id === activeTab;
          return (
            <div
              key={tab.id}
              className={slots.block({
                active: isActive 
              })}
            >
              {tab.content}
            </div>
          );
        })}
      </div>
    </div>
  );
}