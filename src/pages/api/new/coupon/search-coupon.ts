import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'
import { Coupon } from '@/types/coupon'

export interface SearchCouponRequest {
  page?: number
  size?: number
  query?: {
    title?: string
    category?: string
  }
}

export interface SearchCouponResponse {
  success: boolean
  data: Coupon[]
  total: number
  page: number
  size: number
  totalPages: number
}

// search-coupon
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

    const { page = 1, size = 10, query = {} } = req.body
    const { title = '', category = '' } = query

    // 페이지네이션 유효성 검사
    if (page < 1 || size < 1 || size > 100) {
      return res
        .status(400)
        .json({ success: false, error: 'Invalid pagination parameters' })
    }

    await doc.loadInfo()
    const sheet = doc.sheetsByTitle['Coupons']
    if (!sheet) {
      throw new Error('Coupons sheet not found')
    }

    const rows = await sheet.getRows()

    // 모든 쿠폰 데이터 변환
    let allCoupons = rows.map((row) => {
      const rawData = row.toObject()
      return {
        ...rawData,
        balance: parseInt(rawData.balance || '0'),
        deposit: parseInt(rawData.deposit || '0'),
      } as Coupon
    })

    // 검색 필터링 (title, category 별도 검색)
    if (title.trim() || category.trim()) {
      allCoupons = allCoupons.filter((coupon) => {
        const titleMatch =
          !title.trim() ||
          coupon.title.toLowerCase().includes(title.toLowerCase().trim())
        const categoryMatch =
          !category.trim() || coupon.category === category.trim()
        return titleMatch && categoryMatch
      })
    }

    const total = allCoupons.length
    const totalPages = Math.ceil(total / size)
    const startIndex = (page - 1) * size
    const endIndex = startIndex + size

    // 페이지네이션 적용
    const coupons = allCoupons.slice(startIndex, endIndex)

    res.status(200).json({
      success: true,
      data: coupons,
      total,
      page,
      size,
      totalPages,
    })
  } catch (error) {
    console.error('API Error:', error)
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    })
  }
}
