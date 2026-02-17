// /i18n/request.ts
import { getRequestConfig } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  // requestLocale - это Promise из URL
  const requested = await requestLocale;
  
  // Проверяем поддерживается ли локаль
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;
    
  const messages = (await import(`../messages/${locale}.json`)).default;
  
  return {
    locale,
    messages
  };
});