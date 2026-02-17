import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'flex flex-col',
    navItem: 'flex gap-2 px-3 py-3 bg-black-200 mb-1 rounded-sm',
    navIcon: 'w-6 h-6 pt-1 pb-1 flex items-center justify-center',
    navText: '',
  },
});