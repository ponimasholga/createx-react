'use client';
import { useState, useRef, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { styles } from './Search.styles';
import Link from 'next/link';

export interface SearchResult {
  documentId: string;
  title: string;
  slug: string;
  excerpt: string;
  image?: string;
  category?: string;
  price?: number;
  createdAt?: string;
  url: string;
  type: 'service' | 'news' | 'project' | 'product';
}

export interface SearchProps {
  onSearch: (query: string) => void;
  onResultClick?: (result: SearchResult) => void;
  searchFunction: (query: string, limit?: number) => Promise<SearchResult[]>;
}

export function Search({
  onSearch,
  onResultClick,
  searchFunction,
}: SearchProps) {
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const slots = styles();

  // ✅ Очистка таймаута при размонтировании
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const performSearch = useCallback(async (searchQuery: string) => {
    if (searchQuery.length > 2) {
      setIsLoading(true);
      try {
        const results = await searchFunction(searchQuery, 5);
        setSuggestions(results);
      } catch (error) {
        console.error('Search error:', error);
        setSuggestions([]);
      } finally {
        setIsLoading(false);
      }
    } else {
      setSuggestions([]);
    }
  }, [searchFunction]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    setShowSuggestions(true);

    // ✅ Очистка предыдущего таймаута
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      performSearch(value);
    }, 300);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
      setShowSuggestions(false);
      setSuggestions([]);
    }
  };

  const handleSuggestionClick = (result: SearchResult) => {
    setShowSuggestions(false);
    setQuery('');
    setSuggestions([]);
    
    // ✅ Переход по ссылке + вызов колбэка
    router.push(result.url);
    onResultClick?.(result);
  };

  const handleBlur = () => {
    setTimeout(() => {
      // ✅ Проверяем, кликнули ли на suggestion
      if (!inputRef.current?.matches(':focus')) {
        setShowSuggestions(false);
      }
    }, 200);
  };

  return (
    <div className={slots.base()}>
      <div className={slots.wrap()}>
        <div className={slots.container()}>
          <form className={slots.form()} onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              id='search'
              type='text'
              value={query}
              onChange={handleInputChange}
              placeholder='Поиск по сайту'
              onBlur={handleBlur}
              className={slots.input()}
            />
            <button type="submit" className={slots.button()}>
              Искать
            </button>
          </form>
        </div>
      </div>
      
      {showSuggestions && (
        <div className={slots.suggestions()}>
          <div className={slots.container()}>
            {isLoading ? (
              <div className={slots.suggestionsList()}>
                <div className={slots.loading()}>Поиск...</div>
              </div>
            ) : suggestions.length > 0 ? (
              <div className={slots.suggestionsList()}>
                {suggestions.map((item) => (
                  <div
                    key={item.documentId}
                    className={slots.suggestion()}
                    onClick={() => handleSuggestionClick(item)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleSuggestionClick(item);
                      }
                    }}
                  >
                    <Link 
                      href={item.url}
                      className={slots.suggestionLink()}
                      onClick={(e) => e.preventDefault()} // ✅ Предотвращаем дублирование
                    >
                      <div className={slots.suggestionContent()}>
                        <div className={slots.suggestionTitle()}>
                          {item.title}
                        </div>
                        {item.excerpt && (
                          <div className={slots.suggestionExcerpt()}>
                            {item.excerpt}
                          </div>
                        )}
                        {(item.category || item.type) && (
                          <div className={slots.suggestionMeta()}>
                            {item.category || item.type}
                          </div>
                        )}
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              query.length > 2 && (
                <div className={slots.suggestionsList()}>
                  <div className={slots.noResults()}>Ничего не найдено</div>
                </div>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}
