import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'fixed inset-0 z-50 flex items-center justify-center p-4 transition',
    wrap: 'w-full max-w-md bg-white rounded-xl shadow-xl z-60',
    head: 'flex items-center justify-between p-6 border-b',
    heading: 'text-xl font-semibold',
    close: 'p-1 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer',
    closeIcon: 'w-5 h-5',
    body: 'p-6',
    searchWrap: 'relative mb-4 w-full',
    search: 'w-full',
    list: 'pt-4 flex flex-col gap-1',
    back: 'fixed inset-0 z-50 flex items-center justify-center p-4',
    overlay: 'absolute inset-0 bg-black/30 backdrop-blur-sm',
    city: 'cursor-pointer transition hover:text-primary p-2 bg-gray-50'
    
  },
  variants: {
    open: {
      true: {
        base: 'opacity-100'
      },
      false: {
        base: 'opacity-0 pointer-events-none'
      }
    }
  }
});
