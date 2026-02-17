'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { WorkList } from './WorkList';

const meta: Meta<typeof WorkList> = {
  title: 'features/WorkList',
  component: WorkList,
};

export default meta;

type Story = StoryObj<typeof WorkList>;

export const Default: Story = {
    args: {
      items: [
        {
          title: 'Cubes Building',
          type: 'Business Centers',
          photo: {
            id: 1,
            url: ''
          }
        },
        {
          title: 'Cubes Building',
          type: 'Business Centers',
          photo: {
            id: 1,
            url: ''
          }
        },
        {
          title: 'Cubes Building',
          type: 'Business Centers',
          photo: {
            id: 1,
            url: ''
          }
        },
        {
          title: 'Cubes Building',
          type: 'Business Centers',
          photo: {
            id: 1,
            url: ''
          }
        },
      ]
    },
};
  