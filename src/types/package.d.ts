// === 아래부터 전체 교체 ===

interface Package {
  id: string
  title: string
  description: string
  state: 'active' | 'inactive' | 'draft'
  recommendReason: string
  thumbnailUrl?: string
  couponIds: string[]
  coupons?: Coupon[]
  categorys: Category[]
  regions: Region[]
  duration: number
  balance: number
  deposit: number
  createdAt: string
  updatedAt: string
  createdBy: string
}

interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}
