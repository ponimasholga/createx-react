'use client';

import { useRouter, usePathname } from '@/i18n/navigation';
import { useLocale } from 'next-intl';
import { routing } from '@/i18n/routing';

import { styles } from './LanguageSwitcher.styles';

export const LanguageSwitcher = () => {
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = useLocale();

  const switchLanguage = (locale: string) => {
    router.replace(pathname, { locale });
  };

  const slots = styles();

  return (
    <div className={slots.base()}>
      {routing.locales.map((locale) => (
        <button
          key={locale}
          onClick={() => switchLanguage(locale)}
          className={slots.link({
            active:  currentLocale === locale
          })}
        >
          {locale.toUpperCase()}
        </button>
      ))}
    </div>
  );
};
