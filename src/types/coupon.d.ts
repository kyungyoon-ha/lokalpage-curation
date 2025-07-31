export type CouponCategory =
  | 'CACAOTREE_COUPON'
  | 'CAR_COUPON'
  | 'B2B_COUPON'
  | 'VIP_COUPON'

export interface Coupon {
  id: string
  title: string
  description: string
  balance: number
  deposit: number
  category: CouponCategory
}

export interface CreateCouponRequest {
  title: string
  description: string
  balance: number
  deposit: number
  category: CouponCategory
}

export interface UpdateCouponRequest {
  title?: string
  description?: string
  balance?: number
  deposit?: number
  category?: CouponCategory
}
