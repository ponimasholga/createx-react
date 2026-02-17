'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { HeaderSearch } from './HeaderSearch';

const meta: Meta<typeof HeaderSearch> = {
  title: 'ui/features/HeaderSearch',
  component: HeaderSearch,
};

export default meta;

type Story = StoryObj<typeof HeaderSearch>;

export const Default: Story = {
  args: {
  },
};
