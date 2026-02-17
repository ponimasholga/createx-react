export const GET_CATEGORY_QUERY_BY_SLUG = `
  query GetCategory($slug: String!, $locale: I18NLocaleCode) {
    categories(
      locale: $locale
      filters: { slug: { eq: $slug } }
    ) {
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
      }
      parent {
        documentId
      }
      attributes {
        name
        slug
        type
        unit
        options
        filter_type
        sort_order
      }
    }
  }
`;