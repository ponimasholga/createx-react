import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'p-2 w-[200px] shadow-md rounded-sm relative',
    body: 'mb-3',
    gallery: 'block mb-3',
    description: 'line-clamp-3 text-black',
    action: 'mt-3',
    attr: 'mb-1 text-black-500 text-xs',
    title: 'block text-primary line-clamp-2 font-bold mb-3',
    priceWrap: '',
    price: 'font-bold',
    trash: 'absolute top-4 right-4 z-3 cursor-pointer hover:fill-primary hover:text-primary',
  },
});