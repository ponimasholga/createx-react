'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Back } from './Back';

const meta: Meta<typeof Back> = {
  title: 'ui/kit/Back',
  component: Back,
};

export default meta;

type Story = StoryObj<typeof Back>;

export const Default: Story = {
  args: {
    label: "Назад",
    link: '/'
  },
};
