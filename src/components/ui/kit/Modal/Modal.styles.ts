import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'fixed top-0 left-0 bottom-0 right-0 bg-[#1e212cbf] z-90 flex items-center justify-center',
    wrap: 'w-121.5 rounded-sm bg-white p-10 relative',
    close: 'absolute top-7 right-7 cursor-pointer',
    title: 'text-[28px] font-bold mb-6 text-center',
    description: 'mb-3 text-center'
  },
});
