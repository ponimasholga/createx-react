import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'w-full max-w-md px-4',
    label: 'mb-2 block text-sm text-black-800',
    input: 'py-3 px-4 border border-solid rounded-sm',
    error: 'absolute text-red -bottom-5 text-sm',
    select: 'mt-3 block w-full appearance-none rounded-lg bg-white/5 px-3 py-1.5 text-sm/6 focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-white/25  *:text-black',
    icon: 'pointer-events-none absolute top-3 right-3 size-5 text-gray-400 transition-colors group-hover:text-gray-60'
  },
  variants: {
    colorScheme: {
      white: {
        input: 'border-black-400 bg-black-200 placeholder-black/60', 
      },
      grey: {
        input: 'border-[#ffffff33] bg-[#ffffff1f] placeholder-white/70', 
      }
    }
  },
  defaultVariants: {
    colorScheme: 'grey',
  }
});
