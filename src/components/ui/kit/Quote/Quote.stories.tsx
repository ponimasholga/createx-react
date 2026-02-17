'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Quote } from './Quote';

const meta: Meta<typeof Quote> = {
  title: 'ui/kit/Quote',
  component: Quote,
};

export default meta;

type Story = StoryObj<typeof Quote>;

export const Default: Story = {
  args: {
    item: {
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Justo, amet lectus quam viverra mus lobortis fermentum amet, eu. Pulvinar eu sed purus  facilisi. Vitae id turpis tempus ornare turpis quis non. Congue tortor in tot euismod vulputate etiam eros. Vel accumsan at elit neque, ipsum.',
      name: '',
      post: ''
    }
  },
};

export const BigVariants: Story = {
  args: {
    variant: 'large',
    item: {
      text: <><p>Dapibus nec vitae ante mattis. Aliquam phasellus ac dui augue in. Sed aliquet in egestas hac at proin sed quam. 
        Etiam aliquet sagittis non, massa cum pulvinar. Et in leo, tempus purus vestibulum ut blandit et mi. Odio massa purus vel 
        praesent arcu enim elit felis viverra.</p><p>Magna aliquam interdum mattis ipsum arcu. Elit odio elit viverra quis metus amet eleifend amet. Vet suspendisse faucibus tempor ipsum integer. </p></>,
      name: 'Courtney Alexander',
      post: 'CEO - Createx Construction Bureau'
    }
  }
};
