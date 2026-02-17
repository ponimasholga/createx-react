'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { SubscribeForm } from './SubscribeForm';

const meta: Meta<typeof SubscribeForm> = {
  title: 'features/SubscribeForm',
  component: SubscribeForm,
  parameters: {
    backgrounds: {
      default: 'dark',
      values: [
        { name: 'dark', value: '#000000' },
        { name: 'light', value: '#ffffff' }
      ],
    }
  }
};

export default meta;

type Story = StoryObj<typeof SubscribeForm>;

export const Default: Story = {
    args: {
      inputItem: {
        label: 'Ваше Имя'
      }
    },
};
  