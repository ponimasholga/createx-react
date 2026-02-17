import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 transition',
    back: 'fixed inset-0 z-50 flex items-center justify-center p-4',
    overlay: 'absolute inset-0 bg-black/30 backdrop-blur-sm',
    wrap: 'relative bg-white rounded-xl shadow-2xl max-w-sm w-full animate-in slide-in-from-bottom-4 duration-300',
    body: 'p-5',
    head: 'flex items-center gap-3 mb-4',
    headIcon: 'w-5 h-5 text-primary',
    headTitle: 'font-semibold text-lg',
    city: 'text-2xl font-bold text-center py-3 bg-gray-50 rounded-lg mb-6',
    btn: 'flex flex-col gap-2',
    btnSuccess: 'w-full py-3 bg-primary text-white font-medium rounded-lg hover:opacity-60 transition flex items-center justify-center gap-2',
    btnIcon: 'w-4 h-4',
    btnCancel: 'w-full py-3 border border-gray-300 font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2',
    linkCancel: 'w-full py-2 text-gray-500 hover:text-gray-700 text-sm transition-colors cursor-pointer'
  }
});
