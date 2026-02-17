export const GET_NEWS_PAGE_QUERY = `
  query GetNewsPage($locale: I18NLocaleCode) {
    newsPage(locale: $locale) {
      title
      description
      poster {
        url
      }
    }
    news(locale: $locale, sort: "createdAt:desc") {
      title
      documentId
      text
      slug
      publishDate
      news_category {
        title
        documentId
      }
      image {
        url
      }
    }
    newsCategories(locale: $locale) {
      title
      documentId
    }
  }
`;