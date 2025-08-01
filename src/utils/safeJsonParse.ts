export const safeJsonParse = (
  value: string | undefined,
  defaultValue: unknown = [],
) => {
  if (!value || typeof value !== 'string') {
    return defaultValue
  }

  // 빈 문자열이면 기본값 반환
  if (value.trim() === '') {
    return defaultValue
  }

  try {
    return JSON.parse(value)
  } catch {
    // JSON 파싱 실패 시, 단순 문자열을 배열로 변환 시도
    if (value.includes(',')) {
      // 쉼표로 구분된 문자열인 경우
      return value
        .split(',')
        .map((item) => item.trim())
        .filter((item) => item.length > 0)
    } else {
      // 단일 값인 경우 배열로 변환
      return [value.trim()]
    }
  }
}
