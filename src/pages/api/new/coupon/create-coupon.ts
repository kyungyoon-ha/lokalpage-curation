import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'
import { Coupon, CouponCategory } from '@/types/coupon'

export interface CreateCouponRequest {
  title: string
  packageId: string
  description?: string
  balance?: number
  deposit?: number
  category: CouponCategory
}

export interface CreateCouponResponse {
  success: boolean
  data: Coupon
}

// create-coupon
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

    const data: CreateCouponRequest = req.body

    // 필수 필드 검증
    if (!data.title || !data.category) {
      return res
        .status(400)
        .json({ success: false, error: 'Missing required fields' })
    }

    await doc.loadInfo()
    const sheet = doc.sheetsByTitle['Coupons']
    if (!sheet) {
      throw new Error('Coupons sheet not found')
    }

    // ID 생성
    const id = `coupon_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    const now = new Date().toISOString()

    // 새 행 추가
    await sheet.addRow({
      id,
      title: data.title,
      description: data.description || '',
      balance: data.balance?.toString() || '0',
      deposit: data.deposit?.toString() || '0',
      category: data.category,
      createdAt: now,
      updatedAt: now,
    })

    // 응답 데이터 생성
    const coupon: Coupon = {
      id,
      title: data.title,
      description: data.description || '',
      balance: data.balance || 0,
      deposit: data.deposit || 0,
      category: data.category,
    }

    res.status(201).json({ success: true, data: coupon })
  } catch (error) {
    console.error('API Error:', error)
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    })
  }
}
