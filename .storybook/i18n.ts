import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  fallbackLng: 'ru',
  debug: true,
  resources: {
    en: {
      translation: {
        'key': 'Hello from Storybook'
      },
    },
    ru: {
      translation: {
        'key': 'Привет из Storybook'
      },
    },
  },
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
