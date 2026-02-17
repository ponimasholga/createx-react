import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'relative pt-20 pb-20',
    wrap: 'container flex justify-end z-3 relative',
    back: 'absolute object-cover w-full h-full top-0',
    wrapForm: 'shadow-[4px_4px_8px_0px_rgba(34,60,80,0.2)] bg-white block rounded-sm w-124 p-10'
  }
});
