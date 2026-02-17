import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'group block relative',
    wrap: 'inline-flex',
    name: 'text-sm text-black-800 font-bold',
    dropdown: [
      'pt-2 absolute rounded-sm shadow-md right-0',
      'opacity-0 pointer-events-none transition-all duration-200 ease-in-out',
      'group-hover:opacity-100 group-hover:pointer-events-auto'
    ],
    dropdownItem: 'text-sm text-black-800 whitespace-nowrap transition hover:text-primary cursor-pointer',
    dropdownWrap: 'flex flex-col gap-2 p-4 bg-white',
    modalOverlay: 'fixed top-0 left-0 bottom-0 right-0 bg-[#1e212cbf] z-90 flex items-center justify-center',
    modal: 'w-121.5 rounded-sm bg-white p-10',
    modalTitle: 'text-[28px] font-bold mb-6 text-center',
  }
});