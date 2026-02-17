'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Ratings } from './Rating';

const meta: Meta<typeof Ratings> = {
  title: 'ui/kit/Ratings',
  component: Ratings,
};

export default meta;

type Story = StoryObj<typeof Ratings>;


export const Default: Story = {
  args: {
    
  },
};