'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Header } from './Header';

const meta: Meta<typeof Header> = {
  title: 'features/Header',
  component: Header,
};

export default meta;

type Story = StoryObj<typeof Header>;

export const Default: Story = {
  args: {
    links: [
      {
        label: 'About Us',
        url: '/about'
      },
      {
        label: 'Services',
        url: '/services'
      },
      {
        label: 'Work',
        url: '/'
      },
      {
        label: 'News',
        url: '/news'
      },
      {
        label: 'Contacts',
        url: '/contacts'
      }
    ]
  },
};
  