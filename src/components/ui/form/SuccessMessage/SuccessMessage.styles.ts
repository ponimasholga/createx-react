import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'flex flex-col absolute top-0 left-0 right-0 bottom-0 bg-white z-5 justify-center', 
    successMessage: 'flex flex-col items-center',
    successMessageTop: 'flex justify-center mb-4',
    successMessageIcon: 'w-12 h-12 text-green-500',
    successMessageTitle: 'text-lg font-semibold text-primary mb-2 text-center',
    successMessageText: 'font-bold mb-4 text-center'
  }
});
