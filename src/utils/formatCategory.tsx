export const mapCategory: Record<
  Category,
  {
    label: string
    color: string
  }
> = {
  FAMILY: { label: '가족', color: 'magenta' },
  COUPLE: { label: '커플', color: 'pink' },
  SOLO: { label: '솔로', color: 'purple' },
  GROUP: { label: '그룹', color: 'cyan' },
  'CO-WORKER': { label: '동료', color: 'blue' },
  KIDS: { label: '아이', color: 'green' },
  FRIEND: { label: '친구', color: 'orange' },
  ETC: { label: '기타', color: 'gray' },
  LUXURY: { label: '프리미엄', color: 'red' },
  BUDGET: { label: '저예산', color: 'yellow' },
  ADVENTURE: { label: '모험', color: 'green' },
  RELAX: { label: '휴양', color: 'blue' },
  CULTURE: { label: '문화', color: 'purple' },
  NATURE: { label: '자연', color: 'orange' },
  CITY: { label: '도시', color: 'cyan' },
  FOODIE: { label: '미식', color: 'magenta' },
  PHOTO_SPOT: { label: '인생샷', color: 'pink' },
  HONEYMOON: { label: '허니문', color: 'purple' },
  SENIOR: { label: '실버', color: 'orange' },
  KOREAN_GUIDE: { label: '한국인 가이드', color: 'green' },
  JOIN_TOUR: { label: '조인 투어', color: 'blue' },
  PRIVATE_TOUR: { label: '단독 투어', color: 'cyan' },
}

const formatCategory = (category: Category) => {
  try {
    return mapCategory[category]
  } catch {
    return { label: '', color: 'gray' }
  }
}

export default formatCategory
