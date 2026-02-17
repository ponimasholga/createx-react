import { GET_VACANCIES_PAGE_QUERY } from '@/api/queries/getVacanciesPage.query';
import { VacancyType } from '@/types/strapi'

export interface ContactPage {
  title: string;
  description: string;
  banner: { id: number; url: string } | null;
  offices: VacancyType[];
}

export async function getVacanciesPage(locale: string = 'ru') {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;
  try {
    const response = await fetch(`${strapiUrl}/graphql`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        query: GET_VACANCIES_PAGE_QUERY,
        variables: { locale: locale }
      }),
      next: { revalidate: 60 }
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const { data, errors } = await response.json();

    console.log('data Vacancies Page', data)

    if (errors) {
      console.error('GraphQL errors:', errors);
      throw new Error('GraphQL query failed');
    }

    return {
      title: data.vacanciesPage.title,
      description: data.vacanciesPage.description,
      poster: data.vacanciesPage.poster ? { 
        url: `${strapiUrl}${data.vacanciesPage.poster.url}`
      } : null,
      vacancies: data.vacancies.map((vacancy: VacancyType) => ({
        documentId: vacancy.documentId,
        title: vacancy.title,
        address: vacancy.address,
        time: vacancy.time,
      }))
    };

  } catch (error) {
    console.error('Failed to fetch vacancies page data:', error);
    return {
      title: 'Контакты',
      description: 'Свяжитесь с нами',
      banner: null,
      vacancies: []
    };
  }
}