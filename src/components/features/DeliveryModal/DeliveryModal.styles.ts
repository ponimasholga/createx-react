import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'flex fixed top-0 left-0 right-0 bottom-0 z-900 bg-white',
    aside: 'w-120 bg-white p-5 flex-none',
    asideText: 'mb-4',
    asideTitle: 'font-bold text-2xl mb-3',
    asideForm: 'flex flex-col gap-3',
    asideSection: '',
    map: 'flex-grow',
    close: 'absolute top-4 right-4 w-10 h-10 rounded-full bg-white z-6 text-black text-lg font-bold flex items-center justify-center cursor-pointer',
    pointsSmall: 'p-3 mb-3 rounded-sm border border-black-800',
    pointsList: 'list-none p-0',
    detailsPanel: 'w-120 h-full bg-white p-5 flex-none absolute none',
    detailsContent: '',
    detailsTitle: 'heading-3',
    detailsCity: '',
    detailsInfo: 'space-y-4',
    detailsSection: 'flex gap-2',
    detailsSubtitle: 'font-semibold text-gray-700',
    detailsText: 'text-gray-600',
    detailsClose: 'inline-flex items-center gap-2 mb-5 cursor-pointer',
    confirmButton: 'link-primary-full w-full mt-10 text-center justify-center cursor-pointer',
    searchContainer: 'mb-6',
    searchInputWrapper: '',
    searchInput: 'py-3 px-4 border border-solid rounded-sm h-12.5 border-black-400 bg-black-200 placeholder-black/60',
    methodSelector: 'mb-8 flex gap-3',
    methodBtn: 'border border-solid  border-black-400 rounded-sm py-4 px-8 transition cursor-pointer',
    courierSection: '',
    asideFormTitle: 'heading-4 mb-6',
    customRadioItem: '',
    filtersContainer: '',
    filterCheckbox: '',
    loadingState: '',
    emptyState: '',
    statusBadge: '',

  },
  variants: {
    active: {
      true: {
        methodBtn: 'bg-primary text-white border-primary',
        asideSection: '',
      },
      false: {
        methodBtn: '',
        asideSection: 'hidden'
      },
    },
    isOpen: {
      true: {
        statusBadge: '',
      },
      false: {
        statusBadge: ''
      },
    }
  },
});
