import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'relative pb-30',
    poster: 'absolute top-0 left-0 right-0 bottom-0 z-3 flex items-center justify-center before:bg-black-900 before:opacity-60 before:absolute before:z-2 before:top-0 before:right-0 before:w-full before:h-full',
    iconPlay: 'absolute w-20 h-20 rounded-full z-5 bg-primary flex items-center justify-center pointer',
    video: 'w-full h-auto',
    image: 'object-cover w-full h-full',
    heading: 'heading-2 mb-6',
    description: 'text-black-700 text-center',
    videoWrap: 'relative mt-15 rounded-sm overflow-hidden flex items-center justify-center',
    overlay: 'absolute top-0 right-0 left-0 bottom-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300',
    container: 'container',
    playBtn: 'absolute bg-primary rounded-full flex items-center justify-center cursor-pointer hover:opacity-50 transition-[width,height,top,left,opacity] duration-300 ease-in-out z-20',
    mutedBtn: 'absolute bottom-4 left-4 z-30 w-10 h-10 rounded-full bg-primary flex items-center justify-center hover:opacity-50 transition-colors duration-300'
  },
  variants: {
    isPlay: {
      true: {
        playBtn: 'w-10 h-10 top-4 left-4',
        overlay: 'opacity-0 pointer-events-none'
      },
      false: {
        playBtn: 'w-20 h-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
        overlay: 'opacity-100'
      }
    }
  },
  defaultVariants: {
    isPlay: false
  }
});
