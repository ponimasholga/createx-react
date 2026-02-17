'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { PriceRangeFilter } from './PriceRangeFilter';

const meta: Meta<typeof PriceRangeFilter> = {
  title: 'ui/kit/PriceRangeFilter',
  component: PriceRangeFilter,
};

export default meta;

type Story = StoryObj<typeof PriceRangeFilter>;

export const Default: Story = {
  args: {
    filter: {
      id: 10000,
      slug: 'price',
      label: 'Цена',
      type: 'range',
      min: 0,
      max: 10000,
      values: [],
    }
  },
};
