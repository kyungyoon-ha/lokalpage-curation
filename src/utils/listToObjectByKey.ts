export function listToObjectByKey<T>(
  items: T[],
  key: keyof T,
): Record<string, T> {
  if (!items?.length) return {}

  return items.reduce(
    (acc, item) => {
      const keyValue = String(item[key])
      if (!acc[keyValue]) {
        acc[keyValue] = item
      }
      return acc
    },
    {} as Record<string, T>,
  )
}
