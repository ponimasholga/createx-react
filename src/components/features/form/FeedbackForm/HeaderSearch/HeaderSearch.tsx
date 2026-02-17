'use client';
import { useRouter } from 'next/navigation';
import { Search } from '@/components/ui/kit/Search/Search';
import { globalSearch } from '@/api/search'; // ✅ Новый глобальный поиск

import { styles } from './HeaderSearch.styles';

export interface HeaderSearchProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function HeaderSearch({ 
  isOpen = false,
  onClose
}: HeaderSearchProps) {
  const router = useRouter();
  
  const handleSearch = (query: string) => {
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  const handleResultClick = () => {
    onClose?.();
  };

  const slots = styles();

  return (
    <div className={slots.base({ isOpen })}>
      <Search 
        onSearch={handleSearch}
        searchFunction={globalSearch}
        onResultClick={handleResultClick}
      />
    </div>
  );
}
