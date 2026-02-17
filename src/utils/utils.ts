export function buildProductUrl(product: any): string {
  const parentSlug = product.category?.parent?.slug;
  const childSlug = product.category?.slug;
  const productSlug = product.slug;
  
  const pathParts = [parentSlug, childSlug, productSlug].filter(Boolean);
  return `/${pathParts.join('/')}`;
}

export function buildCategoryUrl(category: any): string {
  const parentSlug = category.parent?.slug;
  const categorySlug = category.slug;
  const pathParts = [parentSlug, categorySlug].filter(Boolean);
  return `/${pathParts.join('/')}`;
}
