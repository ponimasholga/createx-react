'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Menu } from './Menu';

const meta: Meta<typeof Menu> = {
  title: 'features/Menu',
  component: Menu,
};

export default meta;

type Story = StoryObj<typeof Menu>;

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
  