import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';

import { Header } from '@/components/layout/Header/Header';
import { Footer } from '@/components/layout/Footer/Footer';
import { FeedbackFormSection } from '@/components/sections/FeedbackFormSection/FeedbackFormSection';
import { ScrollToTopButton } from '@/components/ui/kit/ScrollToTopButton/ScrollToTopButton'
import { CityModal } from '@/components/ui/kit/CityModal/CityModal';
import { CityConfirmation } from '@/components/ui/kit/CityConfirmation/CityConfirmation';

import { getJwtToken, getCurrentUser } from '@/lib/session'; 
import { getInformation } from '@/api/api';
import { FavoritesProvider } from '@/contexts/FavoritesContext';
import { CityProvider } from '@/contexts/CityContext';
import { MenuProvider } from '@/contexts/MenuContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { CartProvider } from '@/contexts/CartContext';
//

import '@/styles/globals.css';

type Props = {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
};

export default async function LocaleLayout({children, params}: Props) {
  const {locale} = await params;
  
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  
  const contacts = await getInformation(locale);
  const jwt = await getJwtToken();
  const user = await getCurrentUser()


  
  return (
    <html lang={locale}>
      <body className="min-h-screen flex flex-col">
        <NextIntlClientProvider>
          <CartProvider>
            <CityProvider>
              <ThemeProvider>
                <FavoritesProvider 
                  jwt={jwt}
                  locale={locale}
                  userId={1 || null} 
                >
                  <MenuProvider>
                    <Header contacts={contacts}  locale={locale}/>
                    <main className="flex-grow">{children}</main>
                    <FeedbackFormSection />
                    <Footer 
                      phone={contacts.phone}
                      email={contacts.email}
                      address={contacts.address}
                      description={contacts.description}
                    />
                    <ScrollToTopButton />
                    <CityModal />
                    <CityConfirmation />
                  </MenuProvider>
                </FavoritesProvider>
              </ThemeProvider>
            </CityProvider>
          </CartProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
