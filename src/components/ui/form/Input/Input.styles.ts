// components/ui/form/Input/Input.styles.ts
import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'flex flex-col w-full relative',
    label: 'mb-2 block text-sm text-black-800',
    input: 'py-3 px-4 border border-solid rounded-sm h-12.5 w-full', // добавил w-full
    error: 'absolute text-red -bottom-5 text-sm',
    inputWrapper: 'relative',
    passwordToggle: 'h-12.5 w-12.5 flex items-center justify-center absolute top-0 right-0 text-gray-400 hover:text-gray-600 transition-colors duration-200'
  },
  variants: {
    colorScheme: {
      white: {
        input: 'border-black-400 bg-black-200 placeholder-black/60', 
      },
      grey: {
        input: 'border-[#ffffff33] bg-[#ffffff1f] placeholder-white/70', 
      }
    },
    hasPasswordToggle: {
      true: {
        input: 'pr-12'
      },
      false: {
        input: ''
      }
    }
  },
  defaultVariants: {
    colorScheme: 'grey',
    hasPasswordToggle: false
  }
});