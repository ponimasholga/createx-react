'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Tabs } from './Tabs';

const meta: Meta<typeof Tabs> = {
  title: 'ui/kit/Tabs',
  component: Tabs,
};

export default meta;

type Story = StoryObj<typeof Tabs>;


export const Default: Story = {
  args: {
    
  },
};