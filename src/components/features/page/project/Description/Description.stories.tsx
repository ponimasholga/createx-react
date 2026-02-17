'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Description } from './Description';

const meta: Meta<typeof Description> = {
  title: 'features/Description',
  component: Description,
};

export default meta;

type Story = StoryObj<typeof Description>;

export const Default: Story = {
    args: {
      items: [
        {
          name: 'Courtney Alexander',
          post: 'CEO, Co-Founder',
          photo: {
            id: 1,
            url: ''
          },
          social_links: []
        },
        {
          name: 'Calvin Fox',
          post: 'CTO, Co-Founder',
          photo: {
            id: 1,
            url: ''
          },
          social_links: []
        },
        {
          name: 'Johnny Lane',
          post: 'Commercial Manager',
          photo: {
            id: 1,
            url: ''
          },
          social_links: []
        },
        {
          name: 'Diane Mccoy',
          post: 'Director of Human Resources',
          photo: {
            id: 1,
            url: ''
          },
          social_links: []
        },
      ]
    },
};
  