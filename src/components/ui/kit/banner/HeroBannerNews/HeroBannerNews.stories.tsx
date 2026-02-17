'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { HeroBannerNews } from './HeroBannerNews';

const meta: Meta<typeof HeroBannerNews> = {
  title: 'ui/kit/banner/HeroBannerNews',
  component: HeroBannerNews,
};

export default meta;

type Story = StoryObj<typeof HeroBannerNews>;

export const Default: Story = {
  args: {
    type: 'news',
    
    banner: {
      heading: 'How to Build Climate Change-Resilient Infrastructure',
      news_category: { id:1, title: 'Industry News'},
      commentsCount: 2
    }
  },
};
  