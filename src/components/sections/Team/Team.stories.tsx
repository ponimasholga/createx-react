'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Team } from './Team';

const meta: Meta<typeof Team> = {
  title: 'sections/Team',
  component: Team,
};

export default meta;

type Story = StoryObj<typeof Team>;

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
