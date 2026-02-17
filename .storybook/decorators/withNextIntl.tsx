import React from 'react';
import { NextIntlClientProvider } from 'next-intl';
import type { Decorator } from '@storybook/react';

// Mock messages
const mockMessages = {
  common: {
    submit: 'Submit',
    cancel: 'Cancel',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    add: 'Add',
    search: 'Search',
    filter: 'Filter',
    sort: 'Sort',
    view: 'View',
    close: 'Close',
    confirm: 'Confirm',
    back: 'Back',
    next: 'Next',
    previous: 'Previous',
  },
  navigation: {
    home: 'Home',
    about: 'About',
    contact: 'Contact',
    services: 'Services',
    products: 'Products',
  },
};

export const withNextIntl: Decorator = (StoryFn, context) => {
  const locale = context.globals.locale || 'en';
  
  return (
    <NextIntlClientProvider locale={locale} messages={mockMessages}>
      <StoryFn />
    </NextIntlClientProvider>
  );
};