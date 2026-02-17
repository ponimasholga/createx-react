import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'w-[285px] h-[285px] bg-white flex items-center flex-col justify-center perspective-1000',
    title: 'text-xl font-bold text-center relative z-5',
    icon: 'ml-auto mr-auto mb-6 relative z-5',
    card: 'relative block w-full h-full overflow-hidden rounded-sm cursor-pointer ',
    cardCon: 'relative w-full h-full transition-transform duration-500 ease-in-out',
    front: 'absolute w-full h-full backface-hidden flex flex-col items-center justify-center bg-white',
    poster: 'absolute w-full h-full object-cover z-2',
    back: 'absolute w-full h-full backface-hidden rotate-y-180 flex flex-col items-center justify-center text-white bg-black before:w-full before:h-full before:bg-black-900 before:opacity-60 before:absolute before:z-3',
  }
});
