'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { HeroBanner } from './HeroBanner';

const meta: Meta<typeof HeroBanner> = {
  title: 'ui/kit/banner/HeroBanner',
  component: HeroBanner,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

type Story = StoryObj<typeof HeroBanner>;

export const Default: Story = {
  args: {
    slides: [
      {
        title: 'CONSTRUCTION',
        text: 'Cras ultrices leo vitae non viverra. Fringilla nisi quisque consequat, dignissim vitae proin ipsum sed. Pellentesque nec turpis purus eget pellentesque integer ipsum elementum felis.',
        poster: {
          id: 1,
          src: '/public/image/slider/image.jpg'
        }
      },
      {
        title: 'Project Development',
        text: 'Volutpat tellus mauris sit sit. Posuere ut sit vestibulum amet viverra in. Est nulla lectus purus tincidunt massa tortor. Hendrerit vulputate elementum blandit massa vitae amet felis eget.',
        poster: {
          id: 1,
          src: '/public/image/slider/image.jpg'
        }
      },
      {
        title: 'Interior Design',
        text: 'Eleifend orci massa et facilisis orci feugiat ac. Congue in ut lacus, turpis accumsan gravida. Aliquet mattis dignissim massa sociis a, id bibendum. Egestas lorem eros, mi cras amet, vel eget molestie. Turpis enim arcu, amet donec massa pellentesque nulla duis. Arcu dictum metus sed purus senectus faucibus eget elementum pretium.',
        poster: {
          id: 1,
          src: '/public/image/slider/image.jpg'
        }
      }
    ]
  },
};
  