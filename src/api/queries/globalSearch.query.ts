// src/api/queries/search.query.ts
export const GLOBAL_SEARCH_QUERY = `
query GlobalSearch($query: String!, $servicesLimit: Int = 5, $newsLimit: Int = 5, $projectsLimit: Int = 5, $productsLimit: Int = 5) {
  services(
    filters: {
      or: [
        { title: { containsi: $query } }
        { description: { containsi: $query } }
      ]
    }
    pagination: { limit: $servicesLimit }
  ) {
    documentId
    title
    description
    slug
    poster { url }
    icon { url }
  }
  news(
    filters: {
      or: [
        { title: { containsi: $query } }
        { text: { containsi: $query } }
      ]
    }
    pagination: { limit: $newsLimit }
  ) {
    documentId
    title
    text
    slug
    image { url }
    news_category { title }
  }

  projects(
    filters: {
      or: [
        { title: { containsi: $query } }
        { type: { containsi: $query } }
      ]
    }
    pagination: { limit: $projectsLimit }
  ) {
    documentId
    title
    type
    slug
    preview_image { url }
  }
  products(
    filters: {
      or: [
        { title: { containsi: $query } }
        { description: { containsi: $query } }
        { category: { title: { containsi: $query } } }
      ]
    }
    pagination: { limit: $productsLimit }
  ) {
    documentId
    title
    description
    slug
    price
    category {
      title
    }
    images {
      url
    }
  }
}

`;
