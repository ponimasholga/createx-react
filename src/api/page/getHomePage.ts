export const GET_HOMEPAGE_QUERY = `query GetHomePage {
    mainPage {
      banner_slides {
        id
        title
        description
        poster {
          url
        }
      }
    }
    services {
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
    news(pagination: { limit: 3 }) {
      documentId
      title
      text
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
      comments {
        id
        name
        date
        message
      }
    }
  }
`