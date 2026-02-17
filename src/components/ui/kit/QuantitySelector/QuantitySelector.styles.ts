import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'items-center flex border border-2 border-primary rounded-sm',
    input: 'h-full block text-center border-t border-b border-gray-300 focus:outline-none focus:border-blue-500',
    btn: 'flex-none h-full p-0 flex items-center justify-center bg-primary text-white cursor-pointer'
  },
  variants: {
    size: {
      sm: {
        base: 'h-10',
        input: 'w-20 text-sm',
        btn: 'w-10'
      },
      md: {
        base: 'h-12 flex-grow ',
        input: 'w-12 text-base',
        btn: 'w-12'
      }
    }
  },
  defaultVariants: {
    size: 'md'
  }
});
