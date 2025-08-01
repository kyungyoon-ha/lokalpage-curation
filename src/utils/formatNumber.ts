export function formatNumber(number: number) {
  try {
    const numStr = number.toString()

    return numStr.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  } catch {
    return number
  }
}
