'use client';
import React from 'react';
import { FilterItem } from '@/types/filters';
import { ProductPreview } from '@/types/product';
import { Checkbox } from '@/components/ui/form/Checkbox/Checkbox';
import { Switch } from '@headlessui/react';
import { styles } from './Filter.styles';

// ✅ ✅ ✅ ТИПЫ ИЗ ХУКА
import type { 
  ActiveFilters, 
  ActiveFilterValue, 
  ActiveFilterTag 
} from '@/hooks/useFilters';
import { PriceRangeFilter } from '@/components/ui/kit/PriceRangeFilter/PriceRangeFilter';

interface FilterProps {
  filters: FilterItem[];
  products: ProductPreview[];
  basePath: string;
  activeFilters: ActiveFilters;     // ✅ ИЗ CategoryPage
  updateFilter: (slug: string, value: ActiveFilterValue) => void;  // ✅ ИЗ CategoryPage
}

export function Filter({ 
  filters, 
  activeFilters, 
  updateFilter 
}: FilterProps) {

  const handleCheckboxChange = (
    filterSlug: string, 
    valueSlug: string, 
    checked: boolean
  ) => {
    const current = (activeFilters[filterSlug] as string[]) || [];
    const newValues = checked 
      ? [...current, valueSlug] 
      : current.filter(v => v !== valueSlug);
    updateFilter(filterSlug, newValues);
  };

  const handleRangeChange = (slug: string, value: { min: number; max: number }) => {
    updateFilter(slug, value);
  };

  const handleToggleChange = (slug: string, checked: boolean) => {
    updateFilter(slug, checked);
  };

  const renderFilterByType = (filter: FilterItem) => {
    const currentValue = activeFilters[filter.slug];
    
    switch (filter.type) {
      case 'range':
        return (
          <PriceRangeFilter
            filter={filter}
            value={[
              (currentValue as any)?.min || filter.min || 0, 
              (currentValue as any)?.max || filter.max || 10000
            ]}
            onChange={(range) => handleRangeChange(filter.slug, { 
              min: range[0], max: range[1] 
            })}
          />
        );
      
      case 'checkbox':
        return (
          <CheckboxFilter
            filter={filter}
            activeValues={currentValue as string[] || []}
            onChange={handleCheckboxChange}
          />
        );
      
      case 'toggle':
        return (
          <ToggleFilter
            filter={filter}
            checked={Boolean(currentValue)}
            onChange={handleToggleChange}
          />
        );
      
      default:
        return null;
    }
  };

  return (
    <div className={styles().base()}>      
      <div className={styles().body()}>
        {filters.map((filter, index) => (
          <section key={filter.slug || index} className={styles().section()}>
            <h4 className={styles().sectionTitle()}>
              {filter.label}
            </h4>
            <div className={styles().content()}>
              {renderFilterByType(filter)}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

// ✅ Подкомпоненты с типами
interface CheckboxFilterProps {
  filter: FilterItem;
  activeValues: string[];
  onChange: (slug: string, valueSlug: string, checked: boolean) => void;
}

function CheckboxFilter({ filter, activeValues, onChange }: CheckboxFilterProps) {
  return (
    <div className="space-y-2">
      {filter.values?.map((value) => (
        <Checkbox 
          key={value.slug}
          label={`${value.name} (${value.count})`}
          checked={activeValues.includes(value.slug)}
          onChange={(checked) => onChange(filter.slug, value.slug, checked)}
        />
      ))}
    </div>
  );
}

interface ToggleFilterProps {
  filter: FilterItem;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

function ToggleFilter({ filter, checked, onChange }: ToggleFilterProps) {
  return (
    <label className="flex items-center cursor-pointer">
      <Switch
        checked={checked}
        onChange={onChange}
        className={`${checked ? 'bg-blue-600' : 'bg-gray-200'} 
          relative inline-flex h-6 w-11 items-center rounded-full transition-colors`}
      >
        <span className={`${checked ? 'translate-x-6' : 'translate-x-1'} 
          pointer-events-none block h-4 w-4 rounded-full bg-white shadow`} />
      </Switch>
      <span className="ml-3 text-sm font-medium">{filter.label}</span>
    </label>
  );
}
