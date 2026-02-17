export const GET_SERVICE_DETAIL_PAGE_QUERY = `
  query GetServiceDetailPage($locale: I18NLocaleCode, $slug: String!) {
    services(filters: { slug: { eq: $slug } }, locale: $locale) {
      poster_detail_page {
        url
      }
      documentId
      title
      poster {
        url
      }
      slug
      description
      icon {
        url
      }
      icon_white {
        url
      }
      page_description
      hows {
        title
        description
      }
    }
  }
`;