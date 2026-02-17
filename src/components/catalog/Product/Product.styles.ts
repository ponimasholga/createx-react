import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'p-2 shadow-md rounded-sm relative',
    body: 'mb-3',
    gallery: 'block mb-3',
    description: 'line-clamp-3 text-black',
    rating: 'mb-3 flex items-center gap-2 mt-3',
    ratingText: 'text-black-700 text-sm leading-[1]',
    action: 'mt-3',
    attr: 'mb-1 text-black-500 text-xs',
    title: 'block text-primary line-clamp-2 font-bold mb-3',
    priceWrap: '',
    bottom: '',
    price: 'font-bold',
    heart: 'absolute top-4 right-4 z-3 cursor-pointer hover:fill-primary hover:text-primary',
  },
  variants: {
    viewMode: {
      grid: {
        base: 'max-w-[320px] hover:shadow-lg transition-shadow',
        gallery: ''
      },
      list: {
        base: 'max-w-full w-full items-center flex gap-4',
        gallery: 'w-[220px] flex-none',
        bottom: 'w-[200px] flex flex-col px-3 flex-none',
        body: 'flex-grow',
        priceWrap: 'text-right'
      }
    },
    favorite: {
      true: {
        heart: 'fill-primary text-primary',
      },
      false: {
        heart: 'text-gray-400 hover:primary transition-colors'  
      }
    }
  },
  defaultVariants: {
    viewMode: 'grid',
    favorite: false
  }
});