// src/api/queries/search.query.ts
export const GET_CATEGORY_QUERY = `
  query GetCategory($locale: I18NLocaleCode) {
    categories(locale: $locale) {
      title
      documentId
      image {
        url
      }
      slug
      categories {
        documentId
        title
        slug
      }
      products {
        documentId
        title
        description
        price
        article
        slug
        images {
          url
        }
        category {
          documentId
        }
        reviews {
          id
          user {
            documentId
            username
          }
          message
          rating
          advantages
          flaws
          answer
          date
        }
      }
      parent {
        documentId
      }
    }
  }
`;