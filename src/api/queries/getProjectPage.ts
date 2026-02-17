export const GET_PROJECT_PAGE_QUERY = `
  query GetProjectsPage($locale: I18NLocaleCode) {
    projectPage(locale: $locale) {
      title
      description
      poster {
        url
      }
      reviews {
        id
        name
        post
        description
        avatar {
          url
        }
      }
    }
    projectTypes(locale: $locale) {
      documentId
      title
      slug
      poster {
        url
      }
    }
  }
`;