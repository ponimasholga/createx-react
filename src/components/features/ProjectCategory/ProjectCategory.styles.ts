import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'pt-30 pb-30 container',
    list: 'grid grid-cols-3 gap-x-5 gap-y-10',
    title: 'text-white font-bold text-lg text-center',
    logoWrap: 'w-full',
    item: 'w-full relative transition hover:opacity-70',
    logo: '',
    body: 'p-2 bg-primary',
  }
});
