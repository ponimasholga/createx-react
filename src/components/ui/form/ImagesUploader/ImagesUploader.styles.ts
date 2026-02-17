// components/ui/form/ImagesUploader/ImagesUploader.styles.ts
import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'space-y-4 w-full',
    
    // Контейнер для превью с местом под новую картинку
    previewContainer: 'flex flex-wrap gap-3 mb-4 p-3 bg-gray-50 rounded-xl min-h-[120px] items-start',
    
    previewItem: [
      'relative w-24 h-24 sm:w-28 sm:h-28 bg-white rounded-lg shadow-sm border-2 border-gray-100 hover:shadow-md transition-all duration-200 overflow-hidden group',
      'flex-shrink-0'
    ],
    
    previewImage: 'w-full h-full object-cover rounded-lg',
    
    addImageButton: [
      'w-24 h-24 sm:w-28 sm:h-28 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center',
      'bg-gradient-to-br from-gray-50 to-gray-100 hover:border-primary hover:bg-primary-50/50',
      'transition-all duration-300 group cursor-pointer hover:shadow-md hover:scale-105',
      'flex-shrink-0'
    ],
    
    addImageIcon: [
      'w-10 h-10 text-gray-400 mb-2',
      'group-hover:text-primary group-hover:scale-110 transition-all duration-200'
    ],
    
    addImageText: [
      'text-sm font-medium text-gray-600',
      'group-hover:text-primary transition-colors'
    ],
    
    progressBar: [
      'absolute bottom-1 left-1 right-1 h-1.5 bg-black/20 rounded-full overflow-hidden'
    ],
    
    progressFill: [
      'h-full bg-gradient-to-r from-primary to-primary-dark rounded-full shadow-inner',
      'transition-all duration-300'
    ],
    
    uploadedIcon: [
      'absolute top-1 right-1 w-6 h-6 bg-green-500 border-2 border-white rounded-full',
      'flex items-center justify-center text-white text-xs font-bold shadow-lg animate-pulse'
    ],
    
    removeButton: [
      'absolute -top-1 -right-1 w-6 h-6 bg-primary  cursor-pointer hover:bg-primary text-white rounded-full',
      'flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100',
      'transition-all duration-200 hover:scale-110 border-2 border-white'
    ],
    
    upload: [
      'flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer',
      'bg-gradient-to-br from-gray-50 to-gray-100 hover:border-primary hover:bg-primary-50/50',
      'transition-all duration-300 group p-6 disabled:opacity-50 disabled:cursor-not-allowed'
    ],
    
    uploadIcon: [
      'w-12 h-12 text-gray-400 mb-4',
      'group-hover:text-primary group-hover:scale-110 transition-all duration-300'
    ],
    
    uploadBody: [
      'text-lg font-semibold text-gray-700 mb-2 text-center',
      'group-hover:text-primary transition-colors'
    ],
    
    uploadText: 'text-sm text-gray-500 text-center leading-relaxed',
    
    uploadButton: 'link-primary-full items-center gap-2 w-full justify-center text-center',
    
    info: 'text-xs text-gray-500 text-center leading-relaxed px-2 py-1 bg-gray-50/50 rounded-lg'
  }
});
