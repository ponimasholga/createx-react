// src/api/queries/search.query.ts
export const GET_HOMEPAGE_QUERY = `
  query GetHomePage($locale: I18NLocaleCode) {
    mainPage(locale: $locale) {
      banner_slides {
        id
        title
        description
        poster {
          url
        }
      }
      video_block {
        controls
        autoplay
        poster {
          url
        }
        title
        description
        src {
          url
        }
      }
      our_core_values {
        label
        description
        icon {
          url
        }
      }
    }
    facts(locale: $locale) {
      title
      value
      color
      fullValue
      symbol
      documentId
    }
    services(locale: $locale) {
      documentId
      title
      description
      slug
      poster {
        documentId
        name
        url
      }
      icon {
        documentId
        name
        url
      }
      icon_white {
        documentId
        name
        url
      }
    }
    projects(filters: { main_page: { eq: true } }, locale: $locale) {
      documentId
      title
      preview_image {
        url
      }
      type
      slug
    }
    news(pagination: { limit: 3 }, locale: $locale) {
      documentId
      title
      text
      publishDate
      news_category {
        documentId
        title
        createdAt
      }
      image {
        documentId
        name
        url
      }
      slug
    }
  }
`;