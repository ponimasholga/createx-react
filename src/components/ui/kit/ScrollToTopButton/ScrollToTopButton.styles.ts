import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'inline-flex items-end fixed bottom-20 right-20 cursor-pointer z-5',
    text: 'text-white text-sm mr-4',
    icon: 'w-10 h-10 rounded-sm bg-primary flex items-center justify-center'
  }
});
