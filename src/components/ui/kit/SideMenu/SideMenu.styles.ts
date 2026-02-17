import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    overlay: "fixed inset-0 bg-black/50 z-900 transition-opacity duration-300 opacity-0 pointer-events-none",
    overlayVisible: "opacity-100 pointer-events-auto",
    base: "fixed top-0 left-0 h-full w-80 bg-white shadow-2xl z-905 transition-transform duration-300 ease-in-out transform -translate-x-full flex flex-col pt-20",
    closeButton: "w-10 h-10 flex items-center justify-center transition-opacity hover:opacity-60 rounded-full bg-primary focus:outline-none cursor-pointer absolute top-4 right-4",
    closeIcon: "text-2xl text-white",
    content: "flex-1 p-6 overflow-y-auto",
    footer: "p-6 border-t border-gray-100",
    footerText: "text-sm text-gray-500 text-center",
    contact: 'flex flex-col gap-9 mt-16',
    contactItem: 'flex items-center',
    contactBody: 'ml-3',
    contactName: 'text-sm text-black-800 font-bold',
    catalog: 'flex font-bold text-lg transition-all duration-200 py-3 px-4 rounded-lg text-white bg-primary w-full mb-4'
  },
  variants: {
    isMenuOpen: {
      true: {
        overlay: 'opacity-100 pointer-events-auto',
        base: 'translate-x-0'
      },
      false: {
        overlay: '',
      }
    }
  },
  defaultVariants: {
    isMenuOpen: false
  }
});
