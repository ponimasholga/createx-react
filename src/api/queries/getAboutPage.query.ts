export const GET_ABOUT_PAGE_QUERY = `
  query GetAboutPage($locale: I18NLocaleCode) {
    aboutUs(locale: $locale) {
      quote {
        text
        name
        post
        avatar {
          url
        }
      }
      title
      description
      poster {
        url
      }
      history {
        id
        date
        gallery {
          id
          label
          image_url {
            url
          }
        }
      }
    }
    advantages(locale: $locale) {
      documentId
      title
      icon {
        url
      }
      description
    }
    ourValues(locale: $locale) {
      documentId
      title
      description
      icon {
        url
      }
    }
    teams(locale: $locale) {
      documentId
      name
      post
      photo {
        url
      }
      social_links {
        id
        label
        url
        type
      }
    }
  }
`;