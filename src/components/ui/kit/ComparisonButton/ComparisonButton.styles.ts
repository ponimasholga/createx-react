import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'relative hover:bg-black-100 rounded-full transition-colors inline-flex cursor-pointer',
    name: 'text-sm text-primary ml-2',
    icon: 'text-gray-400 hover:primary transition-colors'
  }
});
