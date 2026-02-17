import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'pb-30',
    item: 'w-64',
    title: 'text-primary font-bold text-[46px] text-center mt-5',
    description: 'mt-2 text-black-900 text-center',
    wrap: 'container flex justify-between',
    icon: 'm-auto'
  },
});
