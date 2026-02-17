'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Clients } from './Clients';

const meta: Meta<typeof Clients> = {
  title: 'sections/Clients',
  component: Clients,
  parameters: {
    layout: 'fullscreen'
  }
};

export default meta;

type Story = StoryObj<typeof Clients>;


export const Default: Story = {
  args: {
    clients: [
      {
        logo: {
          id: 1,
          url: '/public/profile-image.png',
        },
      },
      {
        logo: {
          id: 1,
          url: '/public/profile-image.png',
        },
      },
      {
        logo: {
          id: 1,
          url: '/public/profile-image.png',
        },
      },
    ]
  },
};