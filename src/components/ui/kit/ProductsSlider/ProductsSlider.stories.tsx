'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { ProductsSlider } from './ProductsSlider';

const meta: Meta<typeof ProductsSlider> = {
  title: 'ui/kit/ProductsSlider',
  component: ProductsSlider,
};

export default meta;

type Story = StoryObj<typeof ProductsSlider>;

export const Default: Story = {
  args: {
    label: "Назад",
    link: '/'
  },
};
