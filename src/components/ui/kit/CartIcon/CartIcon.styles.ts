import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'relative p-2 hover:bg-black-100 rounded-full transition-colors inline-flex',
    icon: 'h-5 w-5',
    count: 'absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center'
  }
});
