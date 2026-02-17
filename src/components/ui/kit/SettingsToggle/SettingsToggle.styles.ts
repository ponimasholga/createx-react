import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'relative inline-flex items-center gap-2',
    switch: 'relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none disabled:opacity-50',
    switchIcon: 'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
    switchLabel: 'text-lg'
  },
  variants: {
    enabled: {
      true: {
        switch: 'bg-primary',
        switchIcon: 'translate-x-6'
      },
      false: {
        switch: 'bg-black-200',
        switchIcon: 'translate-x-1'
      }
    }
  },
  defaultVariants: {
    enabled: false
  }
});
