import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'flex mb-15 container gap-5',
    item: 'duration-200 ease-in w-[calc(100%/6)] cursor-pointer flex transition flex-col items-center justify-center bg-white justify-center p-2.5 text-black-600 font-bold shadow-[4px_4px_8px_0px_rgba(34,60,80,0.2)] rounded-sm',
    iconHover: 'absolute opacity-0 transition duration-200',
    icon: '',
    iconWrap: 'relative mb-4 flex items-center justify-center'
  },
  variants: {
    itemImage: {
      true: {
        item: 'h-38.5'
      }
    },
    active: {
      true: {
        item: 'bg-primary text-white',
        iconHover: 'opacity-100',
        icon: 'opacity-0'
      },
    },
  },
});
