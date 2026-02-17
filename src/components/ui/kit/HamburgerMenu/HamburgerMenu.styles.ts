import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'bg-primary flex items-center justify-center flex-col gap-1 rounded-sm w-10 h-10 ml-5 flex-none cursor-pointer',
    line: 'w-5 h-0.5 bg-white'
  },
});
