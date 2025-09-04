export type CouponCategory =
  | 'CACAOTREE_COUPON'
  | 'CAR_COUPON'
  | 'B2B_COUPON'
  | 'VIP_COUPON'
  | 'RESTAURANT_COUPON'

export interface Coupon {
  id: string
  title: string
  description: string
  balance: number
  deposit: number
  category: CouponCategory
}
