'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Reviews } from './Reviews';

const meta: Meta<typeof Reviews> = {
  title: 'sections/Reviews',
  component: Reviews,
  parameters: {
    layout: 'fullscreen'
  }
};

export default meta;

type Story = StoryObj<typeof Reviews>;


export const Default: Story = {
  args: {
    reviews: [
      {
        name: 'Shawn Edwards',
        post: 'Position, Company name',
        text: <>Ipsum aute sunt aliquip aute et occaecat. Anim minim do cillum eiusmod enim. Consectetur magna cillum consequat minim  laboris cillum laboris voluptate minim proident exercitation ullamco. </>,
        avatar: {
          id: 1,
          url: '/public/profile-image.png',
        },
      },
      {
        name: 'Shawn Edwards 1',
        post: 'Position, Company name',
        text: <>Ipsum aute sunt aliquip aute et occaecat. Anim minim do cillum eiusmod enim. Consectetur magna cillum consequat minim  laboris cillum laboris voluptate minim proident exercitation ullamco. </>,
        avatar: {
          id: 1,
          url: '/public/profile-image.png',
        },
      },
      {
        name: 'Shawn Edwards 34343434',
        post: 'Position, Company name',
        text: <>Ipsum aute sunt aliquip aute et occaecat. Anim minim do cillum eiusmod enim. Consectetur magna cillum consequat minim  laboris cillum laboris voluptate minim proident exercitation ullamco. </>,
        avatar: {
          id: 1,
          url: '/public/profile-image.png',
        },
      },
    ]
  },
};