import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'inline-flex items-center gap-2 cursor-pointer',
    actionsIcon: 'w-4 h-4 flex items-center justify-center',
    name: 'text-sm text-primary',
  },
});
