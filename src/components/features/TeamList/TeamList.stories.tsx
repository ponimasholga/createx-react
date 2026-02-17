'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { TeamList } from './TeamList';

const meta: Meta<typeof TeamList> = {
  title: 'features/TeamList',
  component: TeamList,
};

export default meta;

type Story = StoryObj<typeof TeamList>;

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
  