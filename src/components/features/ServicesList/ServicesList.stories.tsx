'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { ServicesList } from './ServicesList';

const meta: Meta<typeof ServicesList> = {
  title: 'features/ServicesList',
  component: ServicesList,
};

export default meta;

type Story = StoryObj<typeof ServicesList>;

export const Default: Story = {
    args: {
      services: [
        {
          title: 'Construction',
          description: 'Sapien, feugiat faucibus orci arcu, vulputate. Tristique varius consectetur vulputate arcu, scelerisque nisi, nibh. Enim semper id sodales ultricies sed ut ut augue. Mattis habitant venenatis, gravida posuere massa ac interdum. Eget aliquam dignissim ut vestibulum.',
          poster: {
            id: 1,
            url: '/image/services/image-1.jpg'
          },
          slug: '#'
        },
        {
          title: 'Project Development',
          description: 'Volutpat tellus mauris sit sit. Posuere ut sit vestibulum amet viverra in. Est nulla lectus purus tincidunt massa tortor. Hendrerit vulputate elementum blandit massa vitae amet felis eget.',
          poster: {
            id: 1,
            url: '/image/services/image-1.jpg'
          },
          slug: '#'
        },
        {
          title: 'Interior Design',
          description: 'Eleifend orci massa et facilisis orci feugiat ac. Congue in ut lacus, turpis accumsan gravida. Aliquet mattis dignissim massa sociis a, id bibendum. Egestas lorem eros, mi cras amet, vel eget molestie. Turpis enim arcu, amet donec massa pellentesque nulla duis. Arcu dictum metus sed purus senectus faucibus eget elementum pretium. ',
          poster: {
            id: 1,
            url: '/image/services/image-1.jpg'
          },
          slug: '#'
        },
        {
          title: 'Repairs',
          description: 'Facilisis cursus feugiat sit pulvinar amet. Ac facilisi dictum commodo, tortor gravida pretium, orci. Nunc sit sollicitudin id egestas mattis. Turpis viverra nec urna ultrices urna.',
          poster: {
            id: 1,
            url: '/image/services/image-1.jpg'
          },
          slug: '#'
        },
      ]
     },
};
  