import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'relative',
    wrap: 'pt-4 pb-4 bg-white',
    container: 'container',
    form: 'flex gap-5',
    input: 'py-3 px-4 border border-solid rounded-sm h-12.5 border-black-400 bg-black-200 placeholder-black/60 w-full',
    button: 'link-primary-full whitespace-nowrap',
    suggestions: 'absolute top-full left-0 right-0 z-50 bg-white pt-4 pb-4 shadow-lg border border-gray-200',
    suggestionsList: 'flex flex-col gap-2 max-h-[400px] overflow-y-auto',
    suggestion: 'flex items-center p-3 hover:bg-gray-50 rounded-md cursor-pointer transition-colors group',
    suggestionLink: 'flex items-center w-full',
    suggestionContent: 'flex flex-col flex-1 min-w-0',
    suggestionTitle: 'font-medium text-black group-hover:text-primary truncate',
    suggestionExcerpt: 'text-sm text-gray-600 mt-1 line-clamp-2',
    suggestionMeta: 'text-xs text-gray-500 mt-1',
    loading: 'px-3 py-4 text-center text-gray-500 text-sm',
    noResults: 'px-3 py-4 text-center text-gray-500 text-sm',
  }
});
