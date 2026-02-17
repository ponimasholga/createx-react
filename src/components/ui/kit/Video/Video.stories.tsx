'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Video } from './Video';

const meta: Meta<typeof Video> = {
  title: 'ui/kit/Video',
  component: Video,
};

export default meta;

type Story = StoryObj<typeof Video>;

export const Default: Story = {
  args: {
    video: {
      controls: true,
      autoplay: false,
      src: '/public/video/video.mp4',
      poster: {
        id: 1,
        src: '/public/image/slider/image.jpg'
      }
    }
  },
};
