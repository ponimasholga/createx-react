'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Slider } from './Slider';

const meta: Meta<typeof Slider> = {
  title: 'ui/kit/Slider',
  component: Slider,
};

export default meta;

type Story = StoryObj<typeof Slider>;


export const Default: Story = {
  args: {
    nav: true,
    item: {
      images: [
        {
          id: 1,
          src: '/image/slider/image.jpg',
        },
        {
          id: 1,
          src: '/image/services/image-2.jpg',
        },
        {
          id: 1,
          src: '/image/services/image-3.jpg',
        },
        {
          id: 1,
          src: '/image/services/image-4.jpg',
        },
        {
          id: 1,
          src: '/image/services/image-1.jpg',
        }
      ],
    }
  },
};