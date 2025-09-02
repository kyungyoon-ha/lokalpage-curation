import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'
import { Coupon } from '@/types/coupon'

export interface ListCouponRequest {
  couponIds?: string[]
}

export interface ListCouponResponse {
  success: boolean
  data: Coupon[]
}

// list-coupon
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  try {
    if (req.method !== 'POST') {
      res.setHeader('Allow', ['POST'])
      return res.status(405).json({
        success: false,
        error: `Method ${req.method} Not Allowed`,
      })
    }

    const { couponIds = [] }: ListCouponRequest = req.body

    await doc.loadInfo()
    const sheet = doc.sheetsByTitle['Coupons']
    if (!sheet) {
      throw new Error('Coupons sheet not found')
    }

    const rows = await sheet.getRows()

    let coupons: Coupon[]

    if (couponIds && couponIds.length > 0) {
      // 특정 couponIds에 해당하는 쿠폰들만 필터링
      coupons = rows
        .filter((row) => couponIds.includes(row.get('id')))
        .map((row) => {
          const rawData = row.toObject()
          return {
            ...rawData,
            balance: parseInt(rawData.balance || '0'),
            deposit: parseInt(rawData.deposit || '0'),
          } as Coupon
        })
    } else {
      // couponIds가 빈 배열이거나 없으면 전체 쿠폰 리스트 반환
      coupons = rows.map((row) => {
        const rawData = row.toObject()
        return {
          ...rawData,
          balance: parseInt(rawData.balance || '0'),
          deposit: parseInt(rawData.deposit || '0'),
        } as Coupon
      })
    }

    // 최신순으로 정렬 (createdAt 기준)
    coupons = coupons.reverse()

    res.status(200).json({ success: true, data: coupons })
  } catch (error) {
    console.error('API Error:', error)
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    })
  }
}
