'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { CompareSpecsTable } from './CompareSpecsTable';

const meta: Meta<typeof CompareSpecsTable> = {
  title: 'features/CompareSpecsTable',
  component: CompareSpecsTable,
};

export default meta;

type Story = StoryObj<typeof CompareSpecsTable>;

export const Default: Story = {
  args: {
    items: [
      "Пледы",
      "Тепловентиляторы",
      "Холодильники"
    ]
  },
};
  