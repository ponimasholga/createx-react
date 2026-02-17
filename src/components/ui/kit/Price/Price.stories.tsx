'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Price } from './Price';

const meta: Meta<typeof Price> = {
  title: 'ui/kit/Price',
  component: Price,
};

export default meta;

type Story = StoryObj<typeof Price>;

export const Default: Story = {
  args: {
    basePrice: 1378,
    oldPrice: 2000,
    discountPercent: 10
  },
};
