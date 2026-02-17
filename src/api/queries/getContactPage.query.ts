// src/api/queries/search.query.ts
export const GET_CONTACT_PAGE_QUERY = `
  query GetHomePage($locale: I18NLocaleCode) {
    contactPage(locale: $locale) {
      title
      banner {
        url
      }
      description
    }
    offices(locale: $locale) {
      title
      address
      map
      phone
      email
      schedule
    }
  }
`;