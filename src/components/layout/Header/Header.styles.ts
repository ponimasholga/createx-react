import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'fixed top-0 left-0 right-0 z-50',
    wrap: 'transition-all duration-100 z-60 p-4 relative',
    main: 'container flex justify-between items-center',
    mainLeft: 'flex items-center',
    mainRight: 'flex items-center gap-2',
    logo: 'flex items-center flex-none',
    iconSearchBlock: 'flex w-7 h-7 mx-2 cursor-pointer',
    iconSearch: 'w-full h-full',
    cityBtn: 'flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50 cursor-pointer'
  },
  variants: {
    bg: {
      white: {
        base: '',
        wrap: 'bg-white shadow-md',
      },
      transparent: {
        base: '',
        wrap: 'bg-transparent'
      }
    }
  },
  defaultVariants: {
    bg: 'transparent'
  }
});