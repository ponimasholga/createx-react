'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { HeroBannerImage } from './HeroBannerImage';

const meta: Meta<typeof HeroBannerImage> = {
  title: 'ui/kit/banner/HeroBannerImage',
  component: HeroBannerImage,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

type Story = StoryObj<typeof HeroBannerImage>;

export const Default: Story = {
  args: {
    banner: {
      title: 'ABOUT US',
      description: 'Createx Construction Bureau has been successfully operating in the USA construction market since 2000. We are proud to offer you quality construction and exemplary service.',
      poster: {
        id: 1,
        src: '/public/image/slider/image.jpg'
      }
    }
  },
};
  