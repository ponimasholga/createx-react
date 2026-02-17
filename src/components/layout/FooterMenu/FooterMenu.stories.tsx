'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { FooterMenu } from './FooterMenu';

const meta: Meta<typeof FooterMenu> = {
  title: 'features/FooterMenu',
  component: FooterMenu,
};

export default meta;

type Story = StoryObj<typeof FooterMenu>;

export const Default: Story = {
  args: {
    menu: [
      {
        id: 11,
        key: "company",
        items: [
          {
            id: 1,
            key: "about",
            url: "/about"
          },
          {
            id: 2,
            key: "careers", 
            url: "/careers"
          },
          {
            id: 3,
            key: "contacts",
            url: "/contacts"
          }
        ]
      },
      { 
        id: 12,
        key: "experience",
        items: [
          {
            id: 4,
            key: "services",
            url: "/services"
          },
          {
            id: 5,
            key: "projects",
            url: "/projects"
          },
          {
            id: 6,
            key: "news",
            url: "/news"
          }
        ]
      }
    ]
  },
};
  