'use client';
import { useState, useCallback, useEffect } from 'react';
import { FilterItem } from '@/types/filters';

import { styles } from './PriceRangeFilter.styles';

interface PriceRangeFilterProps {
  filter: FilterItem;
  value: [number, number];
  onChange: (value: [number, number]) => void;
}

export function PriceRangeFilter({ filter, value, onChange }: PriceRangeFilterProps) {
  const slots = styles();

  const [inputValues, setInputValues] = useState(value.map(v => v.toString()));

  useEffect(() => {
    setInputValues(value.map(v => v.toString()));
  }, [value]);

  const handleChange = useCallback((index: number, newValue: number) => {
    const clamped = Math.max(filter.min || 0, Math.min(filter.max || 10000, newValue));
    const newRange = [...value] as [number, number];
    newRange[index] = clamped;
    
    if (newRange[0] > newRange[1]) {
      newRange[index === 0 ? 1 : 0] = clamped;
    }
    
    onChange(newRange);
  }, [value, filter.min, filter.max, onChange]);

  return (
    <div className={slots.base()}>
      <div className={slots.wrap()}>
        <input
          type="range"
          min={filter.min || 0}
          max={filter.max || 10000}
          value={value[0]}
          onChange={(e) => handleChange(0, Number(e.target.value))}
          className={slots.line()}
        />
        <input
          type="range"
          min={filter.min || 0}
          max={filter.max || 10000}
          value={value[1]}
          onChange={(e) => handleChange(1, Number(e.target.value))}
          className={slots.line()}
        />
      </div>
      
      {/* Поля ввода */}
      <div className={slots.body()}>
        <input
          type="number"
          value={inputValues[0]}
          onChange={(e) => handleChange(0, Number(e.target.value))}
          className={slots.input()}
          placeholder={(filter.min || 0).toString()}
        />
        <span className={slots.separator()}>—</span>
        <input
          type="number"
          value={inputValues[1]}
          onChange={(e) => handleChange(1, Number(e.target.value))}
          className={slots.input()}
          placeholder={(filter.max || 10000).toString()}
        />
        <span className="px-2 text-gray-500 font-mono">₽</span>
      </div>
      
      {/* Диапазон */}
      <div className={slots.text()}>
        {value[0].toLocaleString()}₽ — {value[1].toLocaleString()}₽
      </div>
    </div>
  );
}
