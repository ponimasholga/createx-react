'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { List } from './List';

const meta: Meta<typeof List> = {
  title: 'ui/kit/List',
  component: List,
};

export default meta;

type Story = StoryObj<typeof List>;


export const Default: Story = {
  args: {
  },
};