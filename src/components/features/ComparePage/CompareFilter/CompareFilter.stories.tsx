'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { CompareFilter } from './CompareFilter';

const meta: Meta<typeof CompareFilter> = {
  title: 'features/CompareFilter',
  component: CompareFilter,
};

export default meta;

type Story = StoryObj<typeof CompareFilter>;

export const Default: Story = {
  args: {
    items: [
      "Пледы",
      "Тепловентиляторы",
      "Холодильники"
    ]
  },
};
  