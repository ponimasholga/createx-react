import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'w-62.5',
    title: 'text-xl font-bold mb-6',
    address: 'text-black-900 mb-1',
    map: 'text-primary underline',
    info: 'flex flex-col mt-5',
    infoItem: 'flex text-black-700',
    infoValue: 'text-black-900 ml-2'
  }
});
