import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'inline-flex items-start relative',
    label: 'text-sm text-black-800',
    checkbox: 'absolute top-0.5 w-4 h-4 opacity-0',
    customCheckbox: 'w-4 h-4 rounded-sm flex border-1 border-primary items-center justify-center mr-3 flex-none mt-0.5 pointer',
    error: '',
    wrapper: ''
  }
});
