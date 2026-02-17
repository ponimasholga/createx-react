import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    overlay: 'fixed inset-0 z-50 flex items-end justify-end bg-black/50 backdrop-blur-sm transition-all duration-300',
    modal: 'bg-white rounded-tl-2xl rounded-bl-2xl shadow-2xl w-full max-w-2xl max-h-[100vh] min-h-[100vh] flex flex-col overflow-hidden',
 
    header: 'flex items-start justify-between p-6 border-b border-gray-100',
    headerContent: 'flex-1',
    title: 'text-2xl font-bold text-gray-900 mb-1',
    subtitle: 'text-gray-600 text-sm line-clamp-2',
    closeButton: 'ml-4 p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors duration-200 text-xl leading-none',

    content: 'flex-1 overflow-y-auto p-6',
    
    storesList: 'space-y-4',

    storeCard: 'p-4 rounded-xl border border-gray-200 hover:opacity-70 transition-all duration-200 flex items-center justify-between',
    storeMain: '',
    storeHeader: 'flex justify-between items-start mb-2',
    storeName: 'font-semibold text-gray-900',
    statusOpen: 'bg-green-500',
    statusClosed: 'bg-red-500',
    storeAddress: 'text-gray-600 text-sm',
    
    storeDetails: 'flex flex-wrap gap-4 text-sm text-gray-500',
    storeDistance: 'flex items-center gap-1.5',
    storeHours: 'flex items-center gap-1.5',
    storePhone: 'flex items-center gap-1.5',
    detailIcon: 'text-gray-400',

    storeActions: 'flex items-center justify-between border-t border-gray-100',
    quantityWrapper: '',
    quantityLabel: 'text-sm text-gray-500 mb-0.5',
    quantityValue: 'text-lg font-semibold text-gray-900',
    noStores: 'text-center py-12',
    noStoresIcon: 'text-4xl mb-4',
    noStoresText: 'text-gray-500 text-lg',
    
    unavailableSection: 'mt-8 border-t border-gray-100 pt-6',
    unavailableSummary: 'cursor-pointer text-gray-600 hover:text-gray-900 transition-colors duration-200 font-medium',
    unavailableList: 'mt-4 space-y-3',
    unavailableStore: 'flex items-center justify-between p-3 rounded-lg bg-gray-50 text-gray-500',
    unavailableName: 'font-medium',
    unavailableAddress: 'text-sm flex-1 mx-4',
    unavailableBadge: 'px-2 py-1 text-xs rounded-full bg-gray-200 text-gray-600 font-medium',
    
    footer: 'p-6 border-t border-gray-100 bg-gray-50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4',
    footerText: 'text-sm text-gray-500 max-w-lg',
    closeModalButton: 'px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors duration-200 font-medium self-end sm:self-auto',
  },
  variants: {
    isOpen: {
      true: {
        overlay: 'opacity-100 visible',
        modal: 'opacity-100',
      },
      false: {
        overlay: 'opacity-0 invisible',
        modal: 'opacity-0',
      },
    },
  },
  defaultVariants: {
    isOpen: false
  },
});