export function mapStrapiResponse<T, R>(
  data: Array<{ id: number; attributes?: T | null }>, // допускаем отсутствие attributes
  mapper: (attributes: T, id: number) => R
): R[] {
  return data
    .filter(item => item.attributes !== undefined && item.attributes !== null) // фильтруем "пустышки"
    .map(({ id, attributes }) => mapper(attributes as T, id));
}