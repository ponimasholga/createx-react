import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'relative',
    imageWrap: 'h-125 rounded-sm overflow-hidden',
    image: 'w-full h-full object-cover',
    thumbsContainer: '',
    imageThumbsWrap: 'w-25 h-25 rounded-sm overflow-hidden',
    arrow: 'group rounded-full bg-white hover:bg-primary w-12 h-12 duration-300 ease-in flex items-center justify-center cursor-pointer',
    arrowPath: 'fill-black-800 group-hover:fill-white transition-colors duration-300',
    arrowWrap: 'flex justify-end absolute'
    
  },
  variants: {
    lineArrow: {
      true: {
        arrowWrap: 'top-4 right-4 z-4 gap-2',
      },
      false: {
        arrowWrap: '-top-28 right-0',
      }
    }
  },
  defaultVariants:{
    lineArrow: false
  }
});
