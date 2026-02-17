import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'flex flex-none pt-30 pb-30',
    list: 'flex flex-col gap-30',
    title: 'text-[32px] font-bold',
    logoWrap: 'w-118.75 flex-none',
    description: 'text-base text-black-700 mt-6',
    item: 'flex items-center gap-20 odd:flex-row-reverse',
    logo: '',
    body: '',
  }
});
