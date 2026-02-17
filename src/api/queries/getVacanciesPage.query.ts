// src/api/queries/search.query.ts
export const GET_VACANCIES_PAGE_QUERY = `
  query GetVacanciesPage($locale: I18NLocaleCode) {
    vacanciesPage(locale: $locale) {
      title
      description
      poster {
        url
      }
    }
    vacancies(locale: $locale) {
      documentId
      title
      address
      time
    }
  }
`;