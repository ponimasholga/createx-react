import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'flex gap-3',
    info: 'w-37.5 flex-none',
    name: 'text-black-900 font-bold',
    date: 'mt-2 text-black-700',
    body: 'text-base text-black-800 leading-[1.6]',
    author: 'inline-flex items-center gap-2'
  },
});
